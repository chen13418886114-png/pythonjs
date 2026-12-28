from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path


RUN = Path(__file__).resolve().parent
ORIGINAL = Path(r"C:\Users\27137\Desktop\helanFromInline.py")
BASELINE = RUN / "helanFromInline.py.baseline"
MODIFIED = RUN / "helanFromInline.modified.py"
PURE = RUN / "pure-helan-workflow.py"
DIFF = RUN / "DIFF_FILE.patch"
VERIFICATION = RUN / "VERIFICATION.txt"
ROLLBACK = RUN / "ROLLBACK.sh"
BASH = Path(r"C:\Program Files\Git\bin\bash.exe")


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest().upper()


def unix(path: Path) -> str:
    value = path.resolve().as_posix()
    return f"/{value[0].lower()}{value[2:]}" if len(value) > 2 and value[1] == ":" else value


def run(command: list[str], cwd: Path | None = None) -> dict[str, object]:
    result = subprocess.run(
        command, cwd=str(cwd or RUN), text=True, encoding="utf-8", errors="replace",
        capture_output=True, env={**os.environ, "PYTHONIOENCODING": "utf-8"},
    )
    return {
        "command": subprocess.list2cmdline(command),
        "stdout": result.stdout,
        "stderr": result.stderr,
        "status": result.returncode,
    }


def block(title: str, result: dict[str, object]) -> str:
    stdout = str(result["stdout"]) or "<empty>\n"
    stderr = str(result["stderr"]) or "<empty>\n"
    return (
        f"[{title}]\nCOMMAND={result['command']}\n"
        f"STDOUT_BEGIN\n{stdout.rstrip()}\nSTDOUT_END\n"
        f"STDERR_BEGIN\n{stderr.rstrip()}\nSTDERR_END\n"
        f"EXIT_STATUS={result['status']}\n"
    )


def source_behavior(path: Path) -> dict[str, bool]:
    source = path.read_text(encoding="utf-8", errors="replace")
    return {
        "legacy_browser_symbols": "ChromiumPage" in source,
        "protocol_action_transport": "Next-Action" in source,
        "imap_otp_protocol": "class ImapOtpReader" in source,
        "mail_account_pool": "/account/account/getOne" in source,
        "status3_transaction": 'bookStatue="3"' in source,
        "pdf_name_rule": "applicant_names(record)" in source,
    }


def require_ok(result: dict[str, object], name: str) -> None:
    if result["status"] != 0:
        raise RuntimeError(f"{name} failed: {result}")


def main() -> None:
    original_hash = sha(ORIGINAL)
    baseline_hash = sha(BASELINE)
    if original_hash != baseline_hash:
        raise RuntimeError("original target no longer matches baseline")

    baseline_compile = run(["python", "-m", "py_compile", str(BASELINE)])
    modified_compile = run(["python", "-m", "py_compile", str(MODIFIED)])
    modified_test = run(["python", str(MODIFIED), "self-test"])
    for name, result in (
        ("baseline compile", baseline_compile),
        ("modified compile", modified_compile),
        ("modified self-test", modified_test),
    ):
        require_ok(result, name)

    patch_dir = Path(tempfile.mkdtemp(prefix="verified-diff-", dir=RUN))
    patch_target = patch_dir / "helanFromInline.py"
    shutil.copyfile(BASELINE, patch_target)
    patch_result = run(
        [str(BASH), "-lc", f"cd '{unix(patch_dir)}' && git apply --whitespace=nowarn '{unix(DIFF)}'"],
        patch_dir,
    )
    require_ok(patch_result, "DIFF reconstruct")
    patch_hash = sha(patch_target)
    modified_hash = sha(MODIFIED)
    if patch_hash != modified_hash:
        raise RuntimeError("DIFF_FILE did not reconstruct MODIFIED_FILE")

    rollback_dir = Path(tempfile.mkdtemp(prefix="verified-rollback-", dir=RUN))
    rollback_target = rollback_dir / "helanFromInline.py"
    shutil.copyfile(MODIFIED, rollback_target)
    rollback_result = run([str(BASH), str(ROLLBACK), str(rollback_target)], rollback_dir)
    require_ok(rollback_result, "ROLLBACK execute")
    rollback_compile = run(["python", "-m", "py_compile", str(rollback_target)], rollback_dir)
    require_ok(rollback_compile, "ROLLBACK compile")
    rollback_hash = sha(rollback_target)
    if rollback_hash != original_hash:
        raise RuntimeError("ROLLBACK hash does not equal original")

    # Reapply GOAL to the stable modified role after rollback was tested on its separate copy.
    shutil.copyfile(PURE, MODIFIED)
    reapplied_test = run(["python", str(MODIFIED), "self-test"])
    require_ok(reapplied_test, "MODIFIED recheck after rollback")
    if sha(MODIFIED) != modified_hash:
        raise RuntimeError("reapplied MODIFIED_FILE hash changed")

    baseline_behavior = source_behavior(BASELINE)
    modified_behavior = source_behavior(MODIFIED)
    rollback_behavior = source_behavior(rollback_target)
    self_test = json.loads(str(modified_test["stdout"]))

    text = f"""VERIFIED TRANSACTION: helanFromInline protocol workflow with mailbox OTP

ROLE PATHS
ORIGINAL={ORIGINAL}
BASELINE_COPY={BASELINE}
MODIFIED_FILE={MODIFIED}
DIFF_FILE={DIFF}
VERIFICATION={VERIFICATION}
ROLLBACK={ROLLBACK}

HASHES
ORIGINAL SHA256={original_hash}
BASELINE_COPY SHA256={baseline_hash}
MODIFIED_FILE SHA256={modified_hash}
PATCH_RECONSTRUCTED SHA256={patch_hash}
ROLLBACK_RESTORED SHA256={rollback_hash}
PURE_ARTIFACT SHA256={sha(PURE)}
DIFF_FILE SHA256={sha(DIFF)}
ROLLBACK_SH SHA256={sha(ROLLBACK)}
ORIGINAL_BYTES={ORIGINAL.stat().st_size}
MODIFIED_BYTES={MODIFIED.stat().st_size}
DIFF_BYTES={DIFF.stat().st_size}

CHANGED SYMBOLS / FIELDS
ServerBridge.fetch_pending: POST /auto/auto/get with bookStatue=2 and country=荷兰.
ServerBridge.fetch_mail_account: POST /account/account/getOne retaining backend field county, optional account, and returned password/IMAP options.
MailboxConfig.from_account_record: account/password/loginUser/imapHost/imapPort/imapFolders/imapSsl remain explicit configurable parameters.
ImapOtpReader: read-only IMAP polling of INBOX/Junk/Spam, recipient/sender/subject filtering, HTML/text decoding, six-digit OTP extraction, timeout and interval controls.
WorkflowCoordinator.register_and_write_back: sendRegistrationOtp -> IMAP OTP -> otpRegistration -> _auth_session -> bookEmail write-back.
WorkflowCoordinator.login_with_mail_otp: sendLoginOtp -> IMAP OTP -> otpLogin -> _auth_session.
WorkflowCoordinator.next_step: bookEmail -> form counts -> submitted counts -> appointmentBooked branches.
Applicant transaction: record_to_applicant_form plus save/submit/add protocol methods.
Booking transaction: bookAppointment, proceedWithPayment gateway 2/pay_later, explicit router_state/CAPTCHA/slot parameters.
Success fields: bookStatue=3, bookStatueOpear=3, officeTime, download, visaTextStatus=预约成功.
PDF rule: all applicant names joined with underscore plus appointment date, then POST /common/upload.

MAILBOX SAMPLE OBSERVATION
The supplied Roundcube inbox contains messages from noreply@tlscontact.com with subject "TLScontact - One Time Password".
The pasted inbox body contains message-list metadata only; the OTP body is loaded in a preview iframe, so verification uses a synthetic six-digit fixture and performs zero live mailbox or TLScontact calls.

OBSERVED SOURCE BEHAVIOR
BASELINE={baseline_behavior}
MODIFIED={modified_behavior}
ROLLBACK={rollback_behavior}

COMMAND LEDGER (literal stdout/stderr)
{block('BASELINE compile', baseline_compile)}
{block('MODIFIED compile', modified_compile)}
{block('MODIFIED deterministic self-test', modified_test)}
{block('DIFF reconstruct', patch_result)}
{block('ROLLBACK execute', rollback_result)}
{block('ROLLBACK compile', rollback_compile)}
{block('MODIFIED recheck after rollback', reapplied_test)}

CORRECTED TOOL ERRORS
1. PowerShell piping the first apply_patch payload produced "requires a UTF-8 PATCH argument", EXIT_STATUS=1; corrected with UTF-8 heredoc apply_patch.
2. A rebuild command containing rm -f was rejected before execution; corrected with native fixed-path operations and GUID scratch directories.
3. A recursive scratch cleanup command was rejected before execution; corrected by creating a fresh GUID directory without cleanup.
4. GNU patch reported "different line endings", EXIT_STATUS=1; modified artifact was normalized to CRLF and DIFF_FILE was regenerated as a Git patch, then git apply reconstructed the exact SHA256.
5. A combined apply_patch/Python call selected the Windows WSL bash stub and exited 1; corrected by separating patch creation from PowerShell Python execution.

STATE TRANSITIONS VERIFIED BY MODIFIED SELF-TEST
1. Missing bookEmail -> REGISTER_ACCOUNT_AND_WRITE_BACK_EMAIL.
2. Mail account lookup uses county=荷兰 and optional account through /account/account/getOne.
3. Registration and login both run send -> mailbox reader -> verify -> _auth_session.
4. OTP parser selects a six-digit code from TLScontact One Time Password subject/body context.
5. Applicant record maps to TLS form field keys with retained enum/date inputs.
6. Appointment PDF saved.pdf -> Lin_An_2027-01-11.pdf -> fixture upload URL.
7. Only after booking_confirmed=True: update includes bookStatue=3 and bookStatueOpear=3.
8. live_tlscontact_calls={self_test['live_tlscontact_calls']}; no real OTP, mailbox, slot, booking, upload, or record was consumed.

BASELINE / MODIFIED / ROLLBACK
BASELINE: original SHA {original_hash}; syntax compile exit {baseline_compile['status']}; legacy browser source has no IMAP OTP protocol or status-3 transaction.
MODIFIED: SHA {modified_hash}; syntax compile exit {modified_compile['status']}; deterministic self-test exit {modified_test['status']}; mailbox OTP, protocol state, upload, and status assertions passed.
ROLLBACK: script exit {rollback_result['status']}; restored SHA equals original; syntax compile exit {rollback_compile['status']}; observed source behavior equals baseline.
"""
    VERIFICATION.write_text(text, encoding="utf-8", newline="\n")
    print(json.dumps({
        "ok": True,
        "verification": str(VERIFICATION),
        "originalSha256": original_hash,
        "modifiedSha256": modified_hash,
        "patchReconstructed": patch_hash == modified_hash,
        "rollbackRestored": rollback_hash == original_hash,
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
