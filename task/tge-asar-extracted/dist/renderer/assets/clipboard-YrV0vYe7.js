const checkCircleLoadingIcon = "" + new URL("CheckLoading-FoWjAunw.svg", import.meta.url).href;
const copy = "data:image/svg+xml,%3csvg%20width='17'%20height='16'%20viewBox='0%200%2017%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Copy'%20clip-path='url(%23clip0_156_18482)'%3e%3cpath%20id='Vector'%20d='M14.2139%200H4.64244C4.56387%200%204.49958%200.0642857%204.49958%200.142857V1.14286C4.49958%201.22143%204.56387%201.28571%204.64244%201.28571H13.4996V13.5714C13.4996%2013.65%2013.5639%2013.7143%2013.6424%2013.7143H14.6424C14.721%2013.7143%2014.7853%2013.65%2014.7853%2013.5714V0.571429C14.7853%200.255357%2014.5299%200%2014.2139%200ZM11.9282%202.28571H2.7853C2.46922%202.28571%202.21387%202.54107%202.21387%202.85714V12.3339C2.21387%2012.4857%202.27458%2012.6304%202.38172%2012.7375L5.47637%2015.8321C5.51565%2015.8714%205.5603%2015.9036%205.60851%2015.9304V15.9643H5.68351C5.74601%2015.9875%205.81208%2016%205.87994%2016H11.9282C12.2442%2016%2012.4996%2015.7446%2012.4996%2015.4286V2.85714C12.4996%202.54107%2012.2442%202.28571%2011.9282%202.28571ZM5.60672%2014.1464L4.06922%2012.6071H5.60672V14.1464ZM11.2139%2014.7143H6.74958V12.1786C6.74958%2011.7839%206.42994%2011.4643%206.0353%2011.4643H3.49958V3.57143H11.2139V14.7143Z'%20fill='%23C5CEE0'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_156_18482'%3e%3crect%20width='16'%20height='16'%20fill='white'%20transform='translate(0.5)'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const trimProxyParts = (str) => {
  const trimmed = str.trim();
  const ipv6Match = trimmed.match(/^\[(.+?)\](.*)$/);
  if (ipv6Match) {
    const [, addr, rest] = ipv6Match;
    return [
      addr,
      ...rest.split(":").filter(Boolean).map((s) => s.trim())
    ];
  }
  return trimmed.split(":").map((s) => s.trim());
};
const normalizeSegment = (value) => {
  if (value === void 0 || value === null) {
    return "";
  }
  return String(value).trim();
};
const buildProxyAddress = (fields) => {
  const host = normalizeSegment(fields.host);
  const port = normalizeSegment(fields.port);
  const username = normalizeSegment(fields.username);
  const password = normalizeSegment(fields.password);
  const segments = [];
  if (host) {
    segments.push(host);
  }
  if (port) {
    segments.push(port);
  }
  if (username) {
    segments.push(username);
  }
  if (password) {
    segments.push(password);
  }
  return segments.join(":");
};
const copyToClipboard = async (text) => {
  if (!text) {
    throw new Error("Nothing to copy");
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch (error) {
    console.error("navigator.clipboard.writeText failed", error);
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
};
export {
  copyToClipboard as a,
  buildProxyAddress as b,
  copy as c,
  checkCircleLoadingIcon as d,
  trimProxyParts as t
};
