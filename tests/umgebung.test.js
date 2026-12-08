// Prüft das Spiel in seinen Umgebungen:
//  1. Plattform WELLapps (g99.wellapps.app, mit derselben CSP wie dort): kein Online-Duell, keine Rangliste, keine
//     Videos, keine Anfrage an fremde Server, kein Service-Worker. Duell gegen den Computer geht.
//  2. App (vorgetäuschtes Capacitor mit AdMob-Stub): Belohnungs-Video über AdMob, Online und Rangliste an.
// Aufruf: node tests/umgebung.test.js   (App muss laufen: python3 -m http.server 8766)
"use strict";
const { chromium, devices } = require("playwright");
const PORT = 8766;

(async () => {
  let failed = 0;
  const check = (ok, msg) => { console.log(`${ok ? "OK  " : "FAIL"} ${msg}`); if (!ok) failed++; };
  const browser = await chromium.launch();

  // 1. Plattform
  {
    const ctx = await browser.newContext({ ...devices["iPhone 13"] });
    const fremd = [], errors = [];
    await ctx.route("**/*", async r => {
      const u = new URL(r.request().url());
      if (u.hostname !== "g99.wellapps.app") { fremd.push(u.href); return r.abort(); }
      const res = await r.fetch({ url: u.href.replace("g99.wellapps.app", "localhost") });
      r.fulfill({ response: res, headers: { ...res.headers(), "content-security-policy": "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; form-action 'none'; base-uri 'self'" } });
    });
    const page = await ctx.newPage();
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => m.type() === "error" && errors.push(m.text()));
    await page.goto(`http://g99.wellapps.app:${PORT}/`);
    await page.waitForTimeout(1200);
    const k = await page.evaluate(() => ({ ...BL.KANN, p: BL.PLATTFORM }));
    check(k.p && !k.online && !k.rang && !k.werbung, "Plattform erkannt: Online, Rangliste und Werbung aus");
    check(!(await page.isVisible("#rankBtn")), "Kein Ranglisten-Knopf");
    await page.click("#duelBtn"); await page.waitForTimeout(200);
    check(!(await page.isVisible("#hostBtn")) && !(await page.isVisible("#codeInput")) && await page.isVisible('[data-bot="mittel"]'), "Duell: nur gegen den Computer");
    check(/^gegen den computer$/i.test((await page.locator("#lobbyStart .label").innerText()).trim()), "Überschrift „Gegen den Computer“");
    await page.click('[data-bot="leicht"]'); await page.waitForTimeout(4000);
    check(await page.evaluate(() => BL.app.mode === "duel" && BL.app.net && BL.app.net.bot), "Duell gegen den Computer läuft");
    await page.click("#quitBtn"); await page.waitForTimeout(200);
    await page.evaluate(() => { BL.startGame("adv", 1); BL.app.g.over = true; });
    await page.waitForTimeout(1500);
    check(await page.isVisible("#endPanel") && !(await page.isVisible("#endAd")), "Nach dem Verlieren kein Video-Angebot");
    await page.click("#quitBtn").catch(() => {}); await page.evaluate(() => BL.toMenu());
    await page.click("#shopBtn"); await page.waitForTimeout(200);
    check(!(await page.locator("#shopList").innerText()).includes("Gratis-Münzen"), "Shop ohne Gratis-Münzen-Video");
    check(await page.evaluate(async () => !navigator.serviceWorker || (await navigator.serviceWorker.getRegistrations()).length === 0), "Kein Service-Worker");
    check(fremd.length === 0, `Keine Anfragen an fremde Server${fremd.length ? ": " + fremd.join(", ") : ""}`);
    check(errors.length === 0, `Keine Konsolenfehler (auch keine CSP-Sperren)${errors.length ? ": " + errors.join("; ") : ""}`);
    await ctx.close();
  }

  // 2. App mit AdMob-Stub
  {
    const ctx = await browser.newContext({ ...devices["Pixel 7"] });
    await ctx.route("**/api/**", r => r.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"ok":true,"liste":[],"anzahl":0}' }));
    await ctx.addInitScript(() => {
      window.__ad = { prepare: 0, show: 0, consent: 0 };
      window.Capacitor = {
        isNativePlatform: () => true, getPlatform: () => "android",
        Plugins: {
          AdMob: {
            requestConsentInfo: async () => { __ad.consent++; return { status: "OBTAINED", canRequestAds: true }; },
            initialize: async () => {}, prepareRewardVideoAd: async () => { __ad.prepare++; },
            showRewardVideoAd: async () => { __ad.show++; return { type: "coins", amount: 1 }; },
          },
          Haptics: { impact() {}, vibrate() {} }, App: { addListener() {}, exitApp() {} },
          Share: { share: async () => {} }, Filesystem: { writeFile: async () => ({ uri: "file:///blasenblitz.png" }) },
        },
      };
    });
    const page = await ctx.newPage(), errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(`http://localhost:${PORT}/`);
    await page.waitForTimeout(1200);
    const k = await page.evaluate(() => ({ ...BL.KANN, n: BL.NATIVE }));
    check(k.n && k.online && k.rang && k.werbung, "App erkannt: Online, Rangliste und Werbung an");
    check(await page.evaluate(() => __ad.consent === 1 && __ad.prepare === 1), "Einwilligung abgefragt, erstes Video vorgeladen");
    await page.click("#shopBtn"); await page.waitForTimeout(200);
    const vorher = await page.evaluate(() => BL.Wallet.coins());
    await page.locator("#shopList .item", { hasText: "Gratis-Münzen" }).locator("button").click();
    await page.waitForTimeout(600);
    const nachher = await page.evaluate(() => BL.Wallet.coins());
    check(nachher === vorher + 25 && await page.evaluate(() => __ad.show === 1 && __ad.prepare === 2), `AdMob-Video gibt +25 Münzen (${vorher} → ${nachher}) und lädt das nächste vor`);
    check(await page.evaluate(async () => !navigator.serviceWorker || (await navigator.serviceWorker.getRegistrations()).length === 0), "In der App kein Service-Worker");
    check(errors.length === 0, `Keine Fehler in der App${errors.length ? ": " + errors.join("; ") : ""}`);
    await ctx.close();
  }

  await browser.close();
  process.exit(failed ? 1 : 0);
})();
