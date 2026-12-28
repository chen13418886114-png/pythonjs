from turnstile_client import TEST_TOKEN, TurnstileClient, getTokenInfo


def main() -> None:
    passed = TurnstileClient.for_testing("pass").verify(TEST_TOKEN)
    assert passed.success is True
    assert passed.hostname == "example.com"

    failed = TurnstileClient.for_testing("fail").verify(TEST_TOKEN)
    assert failed.success is False

    token, cookie, proxy, clientsource = getTokenInfo(
        pox={"http": "http://127.0.0.1:8080"}
    )
    assert token == TEST_TOKEN
    assert cookie == ""
    assert proxy["http"].endswith(":8080")
    assert clientsource == "TURNSTILE_TEST_SITEVERIFY"
    print("Turnstile Python client verification passed")


if __name__ == "__main__":
    main()
