(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var hash = window.location.hash || "";
  var fragmentMatch = hash.match(
    /^#newsletter-(confirm|unsubscribe)=([A-Za-z0-9_-]{43})$/
  );
  var action = fragmentMatch
    ? fragmentMatch[1]
    : params.get("newsletter_action");

  if (action !== "confirm" && action !== "unsubscribe") return;

  var token = fragmentMatch
    ? fragmentMatch[2]
    : (params.get("token") || "");

  window.swayphicsNewsletterLink = Object.freeze({
    action: action,
    token: /^[A-Za-z0-9_-]{43}$/.test(token) ? token : ""
  });

  // New email links use fragments, which are never sent to the web server.
  // Query-based links are still scrubbed for compatibility with older emails.
  params.delete("newsletter_action");
  params.delete("token");
  var cleanQuery = params.toString();
  var cleanHash = fragmentMatch ? "" : hash;
  var safeUrl = window.location.pathname +
    (cleanQuery ? "?" + cleanQuery : "") +
    cleanHash;

  window.history.replaceState({}, "", safeUrl);
})();
