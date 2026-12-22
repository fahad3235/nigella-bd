import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find(d => d.startsWith("chromium_headless_shell"));
const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
const url = "file://" + path.resolve("index.html");
let pass = 0, fail = 0;
const check = (name, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", name); };
for (const width of [1280, 390]) {
  const port = 9950 + (width % 40);
  const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
  try {
    let targets;
    for (let i = 0; i < 50; i++) {
      try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; }
      catch { await new Promise(r => setTimeout(r, 200)); }
    }
    const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
    await new Promise(r => ws.onopen = r);
    let id = 0; const pending = new Map(); const errors = []; const net = [];
    ws.onmessage = e => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
      if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
      if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url);
    };
    const send = (method, params = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
    await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
    await send("Page.navigate", { url });
    await new Promise(r => setTimeout(r, 800));
    const ev = async expr => { const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true }); return r.result?.result?.value; };
    await ev(`localStorage.clear();location.reload()`);
    await new Promise(r => setTimeout(r, 600));
    check(`${width} title`, await ev(`document.title.includes("Nigella BD")`));
    check(`${width} 7 tabs`, await ev(`document.querySelectorAll("#tabs .tab").length===7`));
    check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#view-guide .card").length===8`));
    check(`${width} kalojira visible`, await ev(`document.body.textContent.includes("কালোজিরা")`));
    check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));
    await ev(`document.querySelector('[data-view="types"]').click()`);
    check(`${width} 7 types`, await ev(`document.querySelectorAll("#view-types .card").length===7`));
    await ev(`const i=document.getElementById("typeSearch");i.value="onion";i.dispatchEvent(new Event("input"))`);
    check(`${width} search onion`, await ev(`document.querySelectorAll("#view-types .card").length===1`));
    await ev(`const i2=document.getElementById("typeSearch");i2.value="zzzz";i2.dispatchEvent(new Event("input"))`);
    check(`${width} empty state`, await ev(`!!document.querySelector("#view-types .empty")`));
    await ev(`document.querySelector('[data-view="planner"]').click()`);
    await ev(`document.getElementById("kitchenBtn").click()`);
    check(`${width} kitchen calc`, await ev(`document.getElementById("kitchenOut").textContent.includes("tsp")`));
    await ev(`document.getElementById("fieldBtn").click()`);
    await ev(`document.getElementById("panchBtn").click()`);
    check(`${width} panch calc`, await ev(`document.getElementById("panchOut").textContent.includes("20 g")`));
    check(`${width} field calc`, await ev(`document.getElementById("fieldOut").textContent.includes("kg")`));
    await ev(`document.getElementById("servings").value="0";document.getElementById("kitchenBtn").click()`);
    check(`${width} kitchen validation`, await ev(`document.getElementById("kitchenOut").textContent.length>3 && !document.getElementById("kitchenOut").textContent.includes("tsp")`));
    await ev(`document.querySelector('[data-view="quality"]').click()`);
    check(`${width} 6 quality cards`, await ev(`document.querySelectorAll("#view-quality .card").length===6`));
    await ev(`document.querySelector('[data-view="log"]').click()`);
    check(`${width} empty log`, await ev(`!!document.querySelector("#view-log .empty")`));
    await ev(`document.getElementById("logGrams").value="250";document.getElementById("logTk").value="240";document.getElementById("logAdd").click()`);
    check(`${width} log add`, await ev(`document.querySelectorAll("#view-log .log-row").length===1`));
    check(`${width} log persisted`, await ev(`JSON.parse(localStorage.getItem("nigella-bd-log")).length===1`));
    await ev(`document.querySelector('[data-view="quiz"]').click()`);
    check(`${width} quiz 4 options`, await ev(`document.querySelectorAll("#view-quiz .option").length===4`));
    await ev(`document.querySelectorAll("#view-quiz .option")[1].click()`);
    check(`${width} quiz feedback`, await ev(`document.getElementById("quizWhy").textContent.length>3`));
    await ev(`document.getElementById("langToggle").click()`);
    check(`${width} bangla toggle`, await ev(`document.documentElement.lang==="bn" && document.body.textContent.includes("কালোজিরা")`));
    await ev(`document.querySelector('[data-view="data"]').click()`);
    check(`${width} data view`, await ev(`!!document.getElementById("exportBtn")`));
    check(`${width} 0 page errors`, errors.length === 0);
    if (errors.length) console.log("errors:", errors);
    check(`${width} 0 network requests`, net.length === 0);
    ws.close();
  } finally {
    chrome.kill("SIGKILL");
  }
}
console.log(`${pass}/${pass + fail} smoke tests passed`);
process.exit(fail ? 1 : 0);
