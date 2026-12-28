import importlib.util
import inspect
import sys
from pathlib import Path
from unittest import TestCase
from unittest.mock import patch

from bs4 import BeautifulSoup


MODULE_PATH = Path(__file__).with_name("full_fr_protocol.py")
SPEC = importlib.util.spec_from_file_location("full_fr_protocol", MODULE_PATH)
module = importlib.util.module_from_spec(SPEC)
assert SPEC and SPEC.loader
sys.modules[SPEC.name] = module
SPEC.loader.exec_module(module)


class RecordMappingTests(TestCase):
    def test_booking_date_time_arrays_round_to_five_minutes(self):
        dates, times = module.booking_date_time_arrays({
            "bookDatetimeStart": "2026-11-30 15:31:01",
            "bookDatetimeEnd": "2026-12-01 16:15:00",
        })
        self.assertEqual(dates, ["2026-11-30", "2026-12-01"])
        self.assertEqual(times[0], "15:35")
        self.assertEqual(times[-1], "16:15")

    def test_booking_date_time_arrays_accepts_compatible_field_names(self):
        dates, times = module.booking_date_time_arrays({
            "bookingDatetimeStart": "2026-12-05 08:05:10",
            "bookingDatetimeEnd": "2026-12-05 08:10:00",
        })
        self.assertEqual(dates, ["2026-12-05"])
        self.assertEqual(times, ["08:10"])

    def test_france_visas_date_uses_day_month_year(self):
        self.assertEqual(module.france_visas_date("2020-03-14"), "14/03/2020")
        self.assertEqual(module.france_visas_date("2030-09-01 00:00:00"), "01/09/2030")

    def test_record_account_is_separate_from_applicant_names(self):
        record = {
            "bookEmail": "tls@example.com",
            "applicationSurname1": "ZHANG",
            "applicationName1": "SAN",
        }
        self.assertEqual(module.first_value(record, "bookEmail"), "tls@example.com")

    def test_booking_flow_creates_fra_before_tls_login(self):
        source = inspect.getsource(module.run_booking_task)
        fra_position = source.index("ensure_france_visas_references(task)")
        tls_login_position = source.index("get_account_runtime(task)")
        self.assertLess(fra_position, tls_login_position)

    def test_failed_tasks_remain_in_pending_cache_for_retry(self):
        task = {"task_id": "fr_retry", "record_id": "retry"}
        module._PENDING_TASKS.clear()

        async def fetch_once():
            return [task]

        with patch.object(module, "fetch_booking_tasks", side_effect=fetch_once), patch.object(
            module, "run_booking_task", side_effect=RuntimeError("temporary")
        ), patch.object(module.SERVER, "update_record"):
            import asyncio
            asyncio.run(module.run_cycle())
        self.assertIn("fr_retry", module._PENDING_TASKS)
        module._PENDING_TASKS.clear()

    def test_legacy_france_visas_credentials_are_available(self):
        account = "chen13418886138@163.com"
        self.assertEqual(module.FRANCE_VISAS_PASSWORDS[account], "Woainiccl001@")
        self.assertEqual(module.FRANCE_VISAS_EMAIL_PASSWORDS[account], "WTjEWHBPiJjVtpfv")

    def test_keycloak_login_posts_form_without_matching_localized_button_text(self):
        client = module.FranceVisasHTTP()
        login_page = BeautifulSoup(
            '<form id="kc-form-login" action="/authenticate" method="post">'
            '<input name="username"><input name="password" type="password">'
            '<input name="credentialId" value=""><button name="login">登录</button></form>',
            "html.parser",
        )
        result_page = BeautifulSoup("<main>signed in</main>", "html.parser")
        with patch.object(client, "get", return_value=login_page), patch.object(
            client, "submit", return_value=result_page
        ) as submit:
            client.login("user@example.com", "secret")
        submit.assert_called_once_with({"username": "user@example.com", "password": "secret"})

    def test_keycloak_context_login_action_is_extracted_from_react_shell(self):
        html = (
            '<script>const kcContext = {"url": {'
            '"loginAction": "https://connect.example/authenticate?session_code=a\\u0026execution=b"'
            '}};</script>'
        )
        self.assertEqual(
            module.FranceVisasHTTP._keycloak_context_value(html, "loginAction"),
            "https://connect.example/authenticate?session_code=a&execution=b",
        )

    def test_react_keycloak_login_posts_dynamic_action(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://connect.example/auth"
        client.html = (
            '<script>const kcContext = {"url": {'
            '"loginAction": "https://connect.example/authenticate?session_code=a"'
            '}};</script>'
        )
        response = type("Response", (), {
            "url": "https://application-form.example/home",
            "text": "<main>signed in</main>",
            "raise_for_status": lambda self: None,
        })()
        with patch.object(client.http, "post", return_value=response) as post:
            client._keycloak_login("user@example.com", "secret")
        self.assertEqual(post.call_args.args[0], "https://connect.example/authenticate?session_code=a")
        self.assertEqual(post.call_args.kwargs["data"]["credentialId"], "")

    def test_keycloak_email_code_page_posts_second_dynamic_action(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://connect.example/otp"
        client.html = (
            '<script>const kcContext = {"pageId":"email-code-form","url": {'
            '"loginAction": "https://connect.example/verify?session_code=b"'
            '}};</script>'
        )
        response = type("Response", (), {
            "url": "https://application-form.example/home",
            "text": "<main>signed in</main>",
            "raise_for_status": lambda self: None,
        })()
        with patch.object(client.http, "post", return_value=response) as post:
            client._keycloak_post({"emailCode": "123456"})
        self.assertEqual(post.call_args.args[0], "https://connect.example/verify?session_code=b")
        self.assertEqual(post.call_args.kwargs["data"], {"emailCode": "123456"})

    def test_primefaces_select_uses_real_input_select(self):
        soup = BeautifulSoup(
            '<div id="formStep1:country"></div>'
            '<select id="formStep1:country_input" name="formStep1:country_input">'
            '<option value="CHN">Chinese</option></select>',
            "html.parser",
        )
        self.assertEqual(
            module.FranceVisasHTTP._select_field(soup, "formStep1:country", "Chinese"),
            ("formStep1:country_input", "CHN"),
        )

    def test_existing_incomplete_france_visas_draft_is_reused(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://application-form.example/accueil.xhtml"
        client.html = (
            '<form id="formAccueilUsager">'
            '<button disabled>Create a new application in a new group of applications</button>'
            '<fieldset><a id="edit-first" title="Edit application">Edit application</a></fieldset>'
            '</form>'
        )
        step1 = BeautifulSoup(
            '<form id="formStep1"><select id="formStep1:visas-selected-nationality_input"></select></form>',
            "html.parser",
        )
        with patch.object(client, "submit", return_value=step1) as submit, patch.object(
            client, "select_and_refresh", side_effect=RuntimeError("stop after draft open")
        ):
            with self.assertRaisesRegex(RuntimeError, "stop after draft open"):
                client.create_application({"passport": "E1"}, "深圳", "旅游")
        submit.assert_called_once_with({}, "Edit application", form_id="formAccueilUsager")

    def test_france_visas_resumes_from_step2_via_home_page(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://application-form.example/step2.xhtml"
        client.html = '<form id="formStep2"><input name="formStep2"></form>'
        home = BeautifulSoup(
            '<form id="formAccueilUsager">'
            '<fieldset><a id="edit-first" title="Edit application">Edit application</a></fieldset>'
            '</form>',
            "html.parser",
        )
        step1 = BeautifulSoup(
            '<form id="formStep1"><select id="formStep1:visas-selected-nationality_input"></select></form>',
            "html.parser",
        )
        with patch.object(client, "get", return_value=home) as get, patch.object(
            client, "submit", return_value=step1
        ) as submit, patch.object(
            client, "select_and_refresh", side_effect=RuntimeError("stop after draft open")
        ):
            with self.assertRaisesRegex(RuntimeError, "stop after draft open"):
                client.create_application({"passport": "E1"}, "深圳", "旅游")
        get.assert_called_once_with(module.FRANCE_VISAS_HOME)
        submit.assert_called_once_with({}, "Edit application", form_id="formAccueilUsager")

    def test_france_visas_edit_step2_returns_to_same_draft_step1(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://application-form.example/accueil.xhtml"
        client.html = (
            '<form id="formAccueilUsager"><fieldset>'
            '<a id="edit-first" title="Edit application">Edit application</a>'
            '</fieldset></form>'
        )
        step2 = BeautifulSoup('<form id="formStep2"></form>', "html.parser")
        step1 = BeautifulSoup(
            '<form id="formStep1"><select id="formStep1:visas-selected-nationality_input"></select></form>',
            "html.parser",
        )

        def open_draft(*args, **kwargs):
            client.page_url = "https://application-form.example/step2.xhtml"
            client.html = str(step2)
            return step2

        with patch.object(client, "submit", side_effect=open_draft), patch.object(
            client, "get", return_value=step1
        ) as get, patch.object(
            client, "select_and_refresh", side_effect=RuntimeError("stop after step1")
        ):
            with self.assertRaisesRegex(RuntimeError, "stop after step1"):
                client.create_application({"passport": "E1"}, "深圳", "旅游")
        get.assert_called_once_with("https://application-form.example/step1.xhtml")

    def test_france_visas_ignores_draft_that_already_has_fra(self):
        soup = BeautifulSoup(
            '<form id="formAccueilUsager">'
            '<fieldset>FRA1SZ20267040637<a id="edit-with-fra" title="Edit application">Edit application</a></fieldset>'
            '<fieldset><a id="edit-without-fra" title="Edit application">Edit application</a></fieldset>'
            '</form>',
            "html.parser",
        )
        groups = [
            group.select_one('a[title="Edit application"]')["id"]
            for group in soup.select("fieldset")
            if not module.re.search(r"FRA1[A-Z]{2}\d{11}", group.get_text(" ", strip=True))
        ]
        self.assertEqual(groups, ["edit-without-fra"])

    def test_primefaces_select_posts_ajax_and_merges_partial_response(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://application-form.example/step1.xhtml"
        client.html = (
            '<form id="formStep1" action="/step1.xhtml">'
            '<select id="formStep1:country_input" name="formStep1:country_input" '
            'onchange=\'PrimeFaces.ab({s:"formStep1:country",e:"change",f:"formStep1",'
            'p:"formStep1:country",u:"formStep1:town,formStep1:purpose"});\'>'
            '<option value="">Blank</option><option value="CHN">China</option></select>'
            '<div id="formStep1:town"><select id="formStep1:town_input" name="formStep1:town_input">'
            '<option value="">Blank</option></select></div>'
            '<input name="jakarta.faces.ViewState" value="old"></form>'
        )
        response = type("Response", (), {
            "url": client.page_url,
            "text": """<?xml version='1.0'?><partial-response><changes>
                <update id='formStep1:town'><![CDATA[
                  <select id='formStep1:town_input' name='formStep1:town_input'>
                    <option value='SZX'>Shenzhen</option></select>
                ]]></update>
                <update id='jakarta.faces.ViewState'><![CDATA[new-state]]></update>
            </changes></partial-response>""",
            "raise_for_status": lambda self: None,
        })()
        soup = BeautifulSoup(client.html, "html.parser")
        with patch.object(client.http, "post", return_value=response) as post:
            updated = client.select_and_refresh(soup, "formStep1:country", "China")
        data = post.call_args.kwargs["data"]
        self.assertEqual(data["formStep1:country_input"], "CHN")
        self.assertEqual(data["jakarta.faces.source"], "formStep1:country")
        self.assertEqual(data["jakarta.faces.partial.render"], "formStep1:town formStep1:purpose")
        self.assertEqual(post.call_args.kwargs["headers"]["faces-request"], "partial/ajax")
        self.assertEqual(updated.select_one('#formStep1\\:town_input option')["value"], "SZX")
        self.assertEqual(updated.select_one('input[name="jakarta.faces.ViewState"]')["value"], "new-state")
        self.assertTrue(updated.select_one('#formStep1\\:country_input option[value="CHN"]').has_attr("selected"))

    def test_primefaces_button_posts_ajax_and_follows_redirect(self):
        client = module.FranceVisasHTTP()
        client.page_url = "https://application-form.example/step1.xhtml"
        client.html = (
            '<form id="formStep1" action="/step1.xhtml">'
            '<input name="formStep1" value="formStep1">'
            '<input name="jakarta.faces.ViewState" value="state">'
            '<button id="formStep1:btnValiderModal" name="formStep1:btnValiderModal" '
            'onclick=\'PrimeFaces.ab({s:"formStep1:btnValiderModal",f:"formStep1",'
            'p:"formStep1",u:"formStep1"});return false;\'>Yes</button></form>'
        )
        response = type("Response", (), {
            "url": client.page_url,
            "text": "<?xml version='1.0'?><partial-response><redirect url='/step2.xhtml'/></partial-response>",
            "raise_for_status": lambda self: None,
        })()
        redirected = BeautifulSoup("<main>step two</main>", "html.parser")
        with patch.object(client.http, "post", return_value=response) as post, patch.object(
            client, "get", return_value=redirected
        ) as get:
            result = client.primefaces_submit("Yes", "formStep1")
        data = post.call_args.kwargs["data"]
        self.assertEqual(data["jakarta.faces.source"], "formStep1:btnValiderModal")
        self.assertEqual(data["jakarta.faces.partial.execute"], "formStep1")
        self.assertEqual(data["formStep1:btnValiderModal"], "formStep1:btnValiderModal")
        get.assert_called_once_with("https://application-form.example/step2.xhtml")
        self.assertEqual(result.get_text(strip=True), "step two")

    def test_fra_only_stops_before_tls_runtime(self):
        task = {
            "task_id": "fr_fra_only",
            "record_id": "1892",
            "book_status": 2,
            "operation_status": 0,
            "record": {},
        }
        applicants = [{"index": 1, "fra": "FRA1SZ20267040637"}]
        with patch.object(module, "FRA_ONLY", True), patch.object(
            module, "ensure_france_visas_references", return_value=applicants
        ), patch.object(module, "get_account_runtime") as get_runtime:
            self.assertIsNone(module.run_booking_task(task))
        get_runtime.assert_not_called()

    def test_record_applicants_keeps_legacy_mapping(self):
        applicants = module.record_applicants({
            "password1": "E12345678",
            "applicationSurname1": "ZHANG",
            "applicationName1": "SAN",
            "birthday1": "1990-01-02",
            "fra1": "FRA1SZ20261234567",
        })
        self.assertEqual(len(applicants), 1)
        self.assertEqual(applicants[0]["passport"], "E12345678")
        self.assertEqual(applicants[0]["fra"], "FRA1SZ20261234567")

    def test_center_mapping(self):
        self.assertEqual(module.record_center({"center": "深圳_法国"}), ("深圳", "cnSZX2fr"))

    def test_france_visas_center_name_mapping(self):
        self.assertEqual(module.FRANCE_VISAS_CENTER_NAMES["深圳"], "Shenzhen")

    def test_france_visas_request_retries_transient_dns_error(self):
        client = module.FranceVisasHTTP()
        response = object()
        with patch.object(
            client.http,
            "get",
            side_effect=[RuntimeError("Could not resolve host: example"), response],
        ) as request, patch.object(module.time, "sleep"), patch.object(
            client, "_install_system_dns_overrides"
        ) as install_dns:
            result = client._request("GET", "https://example.test", timeout=10)
        self.assertIs(result, response)
        self.assertEqual(request.call_count, 2)
        install_dns.assert_called_once_with()

    def test_france_visas_system_dns_overrides_are_added_to_curl(self):
        client = module.FranceVisasHTTP()
        with patch.object(
            module.socket,
            "getaddrinfo",
            side_effect=[
                [(module.socket.AF_INET, 1, 6, "", ("172.65.182.160", 443))],
                [(module.socket.AF_INET, 1, 6, "", ("172.65.185.36", 443))],
            ],
        ):
            client._install_system_dns_overrides()
        self.assertEqual(
            client.http.curl_options[module.CurlOpt.RESOLVE],
            [
                "application-form.france-visas.gouv.fr:443:172.65.182.160",
                "connect.france-visas.gouv.fr:443:172.65.185.36",
            ],
        )

    def test_tls_fields_use_captured_form_names(self):
        fields = module.tls_applicant_fields({"type": "旅游"}, {
            "fra": "FRA1SZ20261234567",
            "surname": "ZHANG",
            "given_names": "SAN",
            "sex": "男",
            "birthday": "1990-01-02",
            "passport": "E12345678",
            "phone": "13800138000",
        })
        self.assertEqual(fields["f_cai"], "FRA1SZ20261234567")
        self.assertEqual(fields["f_pass_num"], "E12345678")
        self.assertEqual(fields["f_pers_mobile_phone"], "+8613800138000")


if __name__ == "__main__":
    import unittest
    unittest.main()
