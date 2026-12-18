(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var action = params.get("newsletter_action");
  if (action !== "confirm" && action !== "unsubscribe") return;

  var token = params.get("token") || "";
  if (/^[A-Za-z0-9_-]{43}$/.test(token)) {
    window.swayphicsNewsletterLink = Object.freeze({
      action: action,
      token: token
    });
  }

  params.delete("newsletter_action");
  params.delete("token");
  var cleanQuery = params.toString();
  var safeUrl = window.location.pathname +
    (cleanQuery ? "?" + cleanQuery : "") +
    window.location.hash;

  window.history.replaceState({}, "", safeUrl);
})();
