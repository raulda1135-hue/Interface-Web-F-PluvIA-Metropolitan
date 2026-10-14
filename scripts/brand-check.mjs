#!/usr/bin/env node
/**
 * Portão de ativos de marca compartilhado por browser-smoke.mjs (e testável sem um
 * navegador): um app em canvas quase sempre é um jogo / app visualmente rico, e
 * esses precisam entregar um cartão de compartilhamento personalizado — o placeholder padrão do og.grok.me
 * não é aceitável para eles (veja .grok/skills/og/SKILL.md).
 *
 * Jogos também precisam definir type=x:game em src/lib/og/site.json para que o injetor
 * da plataforma emita og:type nas expansões de cartão de jogo do X, e public/x-banner.jpg para
 * o cartão de feed do X em 50:11. Um arquivo de cartão basta para a gravação emitir /og.jpg, mas
 * o brand-check ainda exige site.json `"card": "custom"` para que o contrato voltado ao agente
 * permaneça explícito.
 *
 * Verificado no sistema de arquivos (não no head HTML servido) para que o preview e as áreas de trabalho
 * no meio da montagem sejam julgados da mesma forma.
 *
 * Também executável, para que a tarefa de marca em segundo plano confira o próprio trabalho antes de
 * reportar (o pai responde sem esperar por ela):
 *
 *   node scripts/brand-check.mjs [--game] [--placeholder-ok] [--root <dir>]
 *
 * Essa execução julga os arquivos em disco mesmo com a tarefa segurando o
 * marcador og-pending; o marcador só silencia o que os portões do pai veem. Ela
 * também exige o cartão personalizado: quem a chama normalmente é a passagem que existe para
 * produzir um, então o placeholder que o pai tolera para um utilitário simples é uma
 * passagem falha aqui. --placeholder-ok é para a outra execução — uma passagem de
 * favicon, ícones de PWA e título para um utilitário simples que mantém o cartão do og.grok.me
 * — em que nenhum cartão é o veredito esperado, e não uma falha.
 */
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { OG_SITE_REL_PATH, readOgSite, siteHasCustomCard } from "./grok-pwa-shared.mjs";

// Acima disto, raspadores de link (prévias de cartão do X inclusas) estouram o tempo ou pulam a
// imagem, então o cartão falha em silêncio ao abrir. O contrato JPEG da skill de og
// (ffmpeg -q:v 4, ~150-300 KB) existe justamente para ficar abaixo disso.
export const MAX_CARD_BYTES = 600 * 1024;

// Escrito pela tarefa de marca enquanto gera, removido quando termina.
export const OG_PENDING_REL_PATH = ".grok/og-pending";
// Um Stop no meio da geração deixa o marcador para trás, então o rebaixamento expira
// em vez de esconder um cartão ausente para sempre nessa área de trabalho.
export const OG_PENDING_MAX_AGE_MS = 10 * 60 * 1000;

export function siteDeclaresOgTypeGame(site) {
  return String(site?.type ?? "").toLowerCase() === "x:game";
}

export function ogPendingActive(workspaceRoot, now = Date.now()) {
  try {
    const { mtimeMs } = statSync(join(workspaceRoot, OG_PENDING_REL_PATH));
    return now - mtimeMs < OG_PENDING_MAX_AGE_MS;
  } catch {
    return false;
  }
}

/**
 * O que os portões do pai veem. A passagem de marca ainda pode estar gerando quando um
 * portão roda, e "missing" mandaria o agente refazer o trabalho da tarefa.
 *
 * Em andamento é silêncio, não uma nota: quem chama reporta este array como avisos, então
 * qualquer coisa deixada nele — por mais que seja redigida — chega ao agente como um.
 */
export function computeBrandWarnings({
  hasCanvas,
  workspaceRoot = "/workspace",
  now = Date.now(),
}) {
  if (ogPendingActive(workspaceRoot, now)) return [];
  return brandWarningsOnDisk({ hasCanvas, workspaceRoot });
}

/**
 * Os arquivos em disco, marcador ignorado — a visão da própria passagem de marca sobre o trabalho.
 * De propósito não exportada: um portão que usasse isto em vez de
 * `computeBrandWarnings` avisaria sobre um cartão que ainda está sendo gerado.
 * `cardRequired` é para quem chama e é a própria passagem de marca: para ela o
 * placeholder é uma falha, não o padrão de utilitário simples que o portão do pai
 * deixa em paz.
 */
function brandWarningsOnDisk({
  hasCanvas,
  workspaceRoot = "/workspace",
  cardRequired = false,
}) {
  const skillPath = join(workspaceRoot, ".grok/skills/og/SKILL.md");
  const sitePath = join(workspaceRoot, OG_SITE_REL_PATH);
  const site = readOgSite(workspaceRoot);
  const cardPath = [
    join(workspaceRoot, "public/og.jpg"),
    join(workspaceRoot, "public/og.png"),
  ].find(existsSync);
  const warnings = [];

  if (cardPath !== undefined) {
    if (statSync(cardPath).size > MAX_CARD_BYTES) {
      warnings.push(
        `BRAND WARNING: ${cardPath} is over 600 KB — link scrapers (X card previews included) `
          + "time out or skip images this heavy, so the card silently fails to unfurl. "
          + `Re-encode as JPEG (public/og.jpg, ffmpeg -q:v 4) per ${skillPath}.`,
      );
    }
    if (!siteHasCustomCard(site)) {
      warnings.push(
        `BRAND WARNING: ${cardPath} exists but ${sitePath} is missing "card": "custom". `
          + "Bake infers custom from the file, but set the flag in "
          + `${sitePath} per ${skillPath} so identity is explicit.`,
      );
    }
  } else if (hasCanvas) {
    warnings.push(
      `BRAND WARNING: this looks like a game/canvas app but ${workspaceRoot}/public/og.jpg `
        + "is missing. Games and visually rich apps must ship a custom 1200x630 share card "
        + "built from the app's own art — the default og.grok.me placeholder card is not "
        + `acceptable for them. You are not done: open ${skillPath} and finish the `
        + "brand-asset pass.",
    );
  } else if (cardRequired) {
    warnings.push(
      `BRAND WARNING: ${workspaceRoot}/public/og.jpg is missing and this pass exists to `
        + "produce it. Generate the 1200x630 card from the app's own art and hand it over "
        + `per ${skillPath}. If no image-generation tool is available in this session, `
        + "report that instead of reporting a pass — the app keeps the og.grok.me "
        + "placeholder.",
    );
  } else {
    warnings.push(
      "BRAND NOTE: no custom public/og.jpg — the platform will serve the og.grok.me placeholder. "
        + "Custom cards are the default for games of every kind (DOM board/word games included), "
        + "whimsical apps, creative tools, and brand-forward pages — only plain utilities "
        + "(converters, CRUD trackers, admin dashboards) keep the placeholder. If this app "
        + `is not a plain utility, finish the brand-asset pass per ${skillPath}.`,
    );
  }

  if (hasCanvas && !siteDeclaresOgTypeGame(site)) {
    warnings.push(
      'BRAND WARNING: this looks like a game/canvas app but src/lib/og/site.json is missing '
        + '"type": "x:game". X uses og:type=x:game to present the unfurl as a game card — set '
        + `it in ${sitePath} per ${skillPath}. Do not invent `
        + "x:type or overload twitter:card as the game signal.",
    );
  }

  // Jogos com um cartão de link personalizado também precisam entregar o cartão de feed do X em 50:11.
  // Pule enquanto ainda estiver no placeholder do og.grok.me — essa passagem ainda não começou.
  if (hasCanvas && cardPath !== undefined) {
    const bannerPath = join(workspaceRoot, "public/x-banner.jpg");
    if (!existsSync(bannerPath)) {
      warnings.push(
        `BRAND WARNING: this looks like a game/canvas app but ${bannerPath} is missing. `
          + "Games need a 50:11 X feed card (1200×264 JPEG) at public/x-banner.jpg — "
          + `open ${skillPath} and finish the brand-asset pass.`,
      );
    } else if (statSync(bannerPath).size > MAX_CARD_BYTES) {
      warnings.push(
        `BRAND WARNING: ${bannerPath} is over 600 KB — link scrapers (X card previews `
          + "included) time out or skip images this heavy, so the feed card silently fails "
          + `to unfurl. Re-encode as JPEG (ffmpeg -q:v 4) per ${skillPath}.`,
      );
    }
  }

  return warnings;
}

export function parseBrandCheckArgs(argv) {
  const usage =
    "usage: node scripts/brand-check.mjs [--game] [--placeholder-ok] [--root <dir>]";
  let game = false;
  let placeholderOk = false;
  let root = null;
  for (let i = 0; i < argv.length; i += 1) {
    // --game roda as checagens que browser-smoke.mjs deriva de um <canvas> real;
    // jogos de tabuleiro/palavra no DOM também precisam delas e não têm canvas a detectar.
    if (argv[i] === "--game") {
      game = true;
    } else if (argv[i] === "--placeholder-ok") {
      placeholderOk = true;
    } else if (argv[i] === "--root") {
      root = argv[++i];
      if (root === undefined) return { error: `--root needs a directory — ${usage}` };
    } else {
      return { error: `unexpected argument: ${argv[i]} — ${usage}` };
    }
  }
  return { game, placeholderOk, root };
}

function isBrandWarning(message) {
  return message.startsWith("BRAND WARNING:");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = parseBrandCheckArgs(process.argv.slice(2));
  if (args.error) {
    console.error(JSON.stringify({ ok: false, error: args.error }, null, 2));
    process.exit(1);
  }
  const workspaceRoot = args.root ?? join(dirname(fileURLToPath(import.meta.url)), "..");
  // Quem chama aqui é a tarefa de marca conferindo o próprio trabalho: ela segura o
  // marcador (reporte-o, mas julgue os ativos em disco) e deve um cartão personalizado
  // desenhe ou não o app num canvas — a menos que tenha sido lançada para um
  // utilitário simples que mantém o placeholder, o que só ela sabe.
  const messages = brandWarningsOnDisk({
    hasCanvas: args.game,
    workspaceRoot,
    cardRequired: !args.placeholderOk,
  });
  const warnings = messages.filter(isBrandWarning);
  console.log(
    JSON.stringify(
      {
        ok: warnings.length === 0,
        workspaceRoot,
        pending: ogPendingActive(workspaceRoot),
        warnings: warnings.length,
        messages,
      },
      null,
      2,
    ),
  );
  process.exitCode = warnings.length === 0 ? 0 : 1;
}
