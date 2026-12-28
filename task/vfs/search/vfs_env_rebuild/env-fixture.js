function generate(input) {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  localStorage.setItem("fixture-user", input.user || "local-test");
  return {
    fixture: true,
    page: location.pathname,
    language: navigator.language,
    languages: Array.from(navigator.languages),
    platform: navigator.platform,
    webdriver: navigator.webdriver,
    viewport: [innerWidth, innerHeight, devicePixelRatio],
    screen: [screen.width, screen.height, screen.availHeight],
    storedUser: localStorage.getItem("fixture-user"),
    nonceHex: Array.from(bytes, value => value.toString(16).padStart(2, "0")).join("")
  };
}
