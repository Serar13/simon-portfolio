#!/usr/bin/env node
// Screenshot a live website with real (not virtual) time, so intro and
// scroll-reveal animations finish before the shot. Drives Google Chrome over
// the DevTools Protocol using Node's built-in WebSocket — no npm packages.
//
// Usage:
//   node tools/capture.mjs <url> <out.png> [options]
// Options:
//   --w 1440 --h 900       viewport in CSS pixels
//   --dpr 2                device pixel ratio (2 = retina)
//   --mobile               emulate a touch phone (mobile UA, touch)
//   --wait 6000            ms to wait after load before running --eval
//   --eval "js"            JS to run in the page (dismiss cookies, scroll…)
//   --after 2500           ms to wait after --eval before the screenshot
//   --scheme light|dark    prefers-color-scheme
//   --clicks "x,y;x,y"     real mouse clicks at CSS-pixel coordinates, run
//                          before --eval (works on canvas apps, e.g. Flutter web)
//   --gap 1500             ms to wait after each click

import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CHROME =
  process.env.CHROME ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const [url, out, ...rest] = process.argv.slice(2);
if (!url || !out) {
  console.error("usage: node tools/capture.mjs <url> <out.png> [options]");
  process.exit(1);
}
const opt = { w: 1440, h: 900, dpr: 2, wait: 6000, after: 2500, gap: 1500, mobile: false };
for (let i = 0; i < rest.length; i++) {
  const k = rest[i].replace(/^--/, "");
  if (k === "mobile") opt.mobile = true;
  else opt[k] = rest[++i];
}
["w", "h", "dpr", "wait", "after", "gap"].forEach((k) => (opt[k] = Number(opt[k])));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PORT = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), "capture-"));

const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ],
  { stdio: "ignore" }
);

async function main() {
  // Wait for the DevTools endpoint.
  let targets;
  for (let i = 0; i < 50; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      if (targets.some((t) => t.type === "page")) break;
    } catch {}
    await sleep(200);
  }
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r, { once: true }));

  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) listeners.forEach((l) => l(msg));
  });
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const n = ++id;
      pending.set(n, { resolve, reject });
      ws.send(JSON.stringify({ id: n, method, params }));
    });
  const once = (method) =>
    new Promise((r) => {
      const l = (m) => {
        if (m.method === method) {
          listeners.splice(listeners.indexOf(l), 1);
          r(m);
        }
      };
      listeners.push(l);
    });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: opt.w,
    height: opt.h,
    deviceScaleFactor: opt.dpr,
    mobile: opt.mobile,
  });
  if (opt.mobile) {
    await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await send("Emulation.setUserAgentOverride", {
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
    });
  }
  if (opt.scheme) {
    await send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-color-scheme", value: opt.scheme }],
    });
  }

  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await Promise.race([loaded, sleep(30000)]);
  await sleep(opt.wait);

  if (opt.clicks) {
    for (const pair of opt.clicks.split(";")) {
      const [x, y] = pair.split(",").map(Number);
      const base = { x, y, button: "left", clickCount: 1 };
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      await send("Input.dispatchMouseEvent", { ...base, type: "mousePressed" });
      await send("Input.dispatchMouseEvent", { ...base, type: "mouseReleased" });
      await sleep(opt.gap);
    }
  }

  if (opt.eval) {
    const res = await send("Runtime.evaluate", {
      expression: `(async () => { ${opt.eval} })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) console.error("eval error:", res.exceptionDetails.text);
    else if (res.result && res.result.value !== undefined) console.log("eval:", res.result.value);
    await sleep(opt.after);
  }

  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(out, Buffer.from(shot.data, "base64"));
  console.log(`saved ${out}`);
  ws.close();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => {
    chrome.kill();
    setTimeout(() => rmSync(profile, { recursive: true, force: true }), 500);
  });
