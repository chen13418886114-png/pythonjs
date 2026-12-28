const http = require("http");
const WebSocket = require("D:/pythonPj/task/tge-asar-extracted/node_modules/ws");
const port = Number(process.argv[2]);

http.get(`http://127.0.0.1:${port}/json/list`, (res) => {
  let raw = "";
  res.on("data", (chunk) => (raw += chunk));
  res.on("end", () => {
    const page = JSON.parse(raw).find((item) => item.type === "page" && item.url.includes("baidu.com"));
    if (!page) throw new Error("Baidu page not found");
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    ws.on("open", () => {
      ws.send(JSON.stringify({
        id: 1,
        method: "Runtime.evaluate",
        params: {
          expression: `({title:document.title,url:location.href,text:document.body?.innerText?.slice(0,500),html:document.documentElement?.outerHTML?.slice(0,500)})`,
          returnByValue: true,
        },
      }));
    });
    ws.on("message", (data) => {
      const message = JSON.parse(data.toString());
      if (message.id === 1) {
        console.log(JSON.stringify(message.result.result.value, null, 2));
        ws.close();
      }
    });
  });
});
