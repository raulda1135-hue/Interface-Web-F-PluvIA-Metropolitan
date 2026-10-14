#!/usr/bin/env node
// Captura um PNG de preview 1280x800 do servidor de desenvolvimento (argv[2] -> argv[3]).
// Contrato com SandboxInternal.CapturePreviewThumbnail: sai com 0 somente depois que o
// PNG é gravado; o serviço trata qualquer saída diferente de zero como uma omissão condicionada e
// não baixa o arquivo.
import { chromium } from "playwright";
import { checkedOutputPath, checkedUrl } from "./browser-guard.mjs";

// O serviço sempre passa uma URL de loopback e um caminho em /tmp; as checagens mantêm isso
// verdadeiro quando o script é invocado à mão.
const url = checkedUrl(process.argv[2] || "http://127.0.0.1:8080/");
const outPng = checkedOutputPath(process.argv[3] || "/tmp/preview-thumbnail.png", [
  "/tmp",
  "/workspace",
]);
const timeoutMs = Number(process.env.PREVIEW_THUMBNAIL_TIMEOUT_MS || 45000);

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  // `domcontentloaded`, não `networkidle`: o Vite mantém um websocket de HMR aberto, então
  // networkidle nunca se estabiliza e queimaria o timeout inteiro.
  const resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: timeoutMs });
  const status = resp?.status() ?? 0;
  await page.waitForTimeout(1000);

  await page.screenshot({ path: outPng, fullPage: false });

  console.log(JSON.stringify({ url, status, screenshot: outPng }, null, 2));
} catch (err) {
  console.error(JSON.stringify({ ok: false, url, error: String(err?.message || err) }, null, 2));
  // Define o código em vez de process.exit() para que o teardown do navegador no `finally`
  // sempre rode (evita vazar o Chromium entre chamadas de captura repetidas).
  process.exitCode = 1;
} finally {
  await browser.close();
}
