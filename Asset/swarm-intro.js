/*
 * swarm-intro.js — Plays the live Multi-Agent "Swarm Rebuild" animation automatically
 * every time the portfolio opens, WITH the live bottom HUD bar visible
 * (agent dots, live agent/layer counts, progress bar, Tour, speed, Go live, Replay, Close).
 *
 * Engine credit: Swarm Rebuild by DhvanilPatel
 * (https://github.com/DhvanilPatel/swarm-cursors)
 * A tribute to Swarm by Joel Califa (https://joelcalifa.com)
 */
(() => {
  "use strict";

  const SRC = "./Asset/vendor/swarm.js";
  const MAX_MS = 10 * 60 * 1000;
  let running = false;
  let cancelled = false;
  let cachedCode = null;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = (test, ms) =>
    new Promise((resolve, reject) => {
      const t0 = Date.now();
      (function poll() {
        if (cancelled) return reject(new Error("swarm-intro: cancelled"));
        const v = test();
        if (v) return resolve(v);
        if (Date.now() - t0 > ms) return reject(new Error("swarm-intro: timed out"));
        setTimeout(poll, 100);
      })();
    });

  const swarm = () => window.__swarmRebuild;

  async function waitForReady() {
    await until(() => document.querySelector("#home .hero-portrait img"), 15000);
    if (document.fonts && document.fonts.ready) {
      await Promise.race([document.fonts.ready, sleep(2500)]);
    }
    const heroImg = document.querySelector("#home .hero-portrait img");
    if (heroImg && !heroImg.complete) {
      await new Promise((resolve) => {
        heroImg.addEventListener("load", resolve, { once: true });
        heroImg.addEventListener("error", resolve, { once: true });
        setTimeout(resolve, 4000);
      });
    }
    await sleep(250);
  }

  async function play() {
    if (running) return;
    running = true;
    cancelled = false;

    const root = document.documentElement;
    const motionBtn = document.querySelector(".motion-toggle");
    const motionWasOn = !!motionBtn && root.dataset.motion === "on";

    try {
      await waitForReady();
      if (cancelled) return;

      // Turn Motion off temporarily so off-screen reveal blocks are visible for the swarm snapshot.
      const activeMotionBtn = document.querySelector(".motion-toggle");
      if (motionWasOn && activeMotionBtn && root.dataset.motion === "on") {
        activeMotionBtn.click();
        await sleep(500);
      }
      if (cancelled) return;

      // Sweep once down the page so all lazy images and sections are rendered before snapshotting.
      const h = Math.max(root.scrollHeight, document.body.scrollHeight);
      const step = Math.max(360, window.innerHeight * 0.65);
      for (let y = 0; y < h; y += step) {
        if (cancelled) return;
        window.scrollTo({ top: y, behavior: "instant" });
        await sleep(60);
      }
      window.scrollTo({ top: h, behavior: "instant" });
      await sleep(220);
      window.scrollTo({ top: 0, behavior: "instant" });
      await sleep(350);
      if (cancelled) return;

      // Fetch and run the local Swarm Rebuild engine.
      if (!cachedCode) {
        cachedCode = await (await fetch(SRC)).text();
      }
      if (cancelled) return;

      (0, eval)(cachedCode);
      const app = await until(
        () => swarm() && swarm().app && swarm().app.engine && swarm().app.engine.ready && swarm().app,
        60000
      );
      if (cancelled) return;

      // Keep the Swarm bottom HUD bar VISIBLE (agent dots, live counts, progress bar, controls).
      app.view.hud.style.removeProperty("display");

      // Start Tour so the swarm builds the entire portfolio automatically as it scrolls.
      const tourBtn = app.view.root.querySelector('[data-a="tour"]');
      if (tourBtn) tourBtn.click();

      // Wait until the build completes OR the user closes/exits via the HUD or Escape.
      await until(() => app.complete || !swarm() || !swarm().app, MAX_MS);
      if (cancelled || !swarm() || !swarm().app) return;

      await sleep(1600);
      swarm().stop(true);
      await sleep(1200);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (_) {
      // Fall back gracefully to the live interactive portfolio.
    } finally {
      try {
        if (swarm() && swarm().app) swarm().stop(false);
      } catch (_) {}
      delete window.__swarmRebuild;
      const liveMotionBtn = document.querySelector(".motion-toggle");
      if (motionWasOn && liveMotionBtn && root.dataset.motion === "off") {
        liveMotionBtn.click();
      }
      running = false;
    }
  }

  window.replaySwarmIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    play();
  };

  if (document.readyState === "complete") {
    play();
  } else {
    window.addEventListener("load", play, { once: true });
  }
})();
