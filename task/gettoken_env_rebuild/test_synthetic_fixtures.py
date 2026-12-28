from synthetic_fixtures import generate_fixture, get_token_info_fixture


def main() -> None:
    first = generate_fixture("repeatable")
    second = generate_fixture("repeatable")
    assert first.token == second.token
    assert first.clientsource == second.clientsource
    assert first.synthetic is True
    token, cookie, proxy, clientsource = get_token_info_fixture(
        pox={"http": "http://127.0.0.1:8080"},
        user_name="fixture@example.test",
    )
    assert token.startswith("SYNTHETIC.TURNSTILE.")
    assert cookie.startswith("cf_clearance=SYNTHETIC_CF_")
    assert proxy["http"].endswith(":8080")
    assert len(clientsource) > 300
    print("synthetic fixture verification passed")


if __name__ == "__main__":
    main()
