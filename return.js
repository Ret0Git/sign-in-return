"use strict";
// Hands a sign-in reply to the app on this PC. Nothing is stored, and nothing is sent anywhere else.
(function () {
  // Each page names its own app link, so a test reply can never reach the real account.
  const scheme = document.currentScript.dataset.scheme;
  const query = new URLSearchParams(window.location.search);
  // Take the one-time code out of the address bar and the browser history straight away.
  window.history.replaceState(null, "", window.location.pathname);

  const message = document.getElementById("message");
  const passed = ["code", "state"];
  const complete = passed.every((name) => query.getAll(name).length === 1 && query.get(name) !== "");
  if (!complete) {
    message.textContent = "There is no sign-in to finish. Go back to the app and start again.";
    return;
  }

  const link = scheme + "://signin?" +
    passed.map((name) => name + "=" + encodeURIComponent(query.get(name))).join("&");
  const open = document.getElementById("open");
  open.href = link;
  open.hidden = false;
  message.textContent = "If your browser asks, allow it to open Buyer Assistant. You can then close this page.";
  window.location.assign(link);
})();
