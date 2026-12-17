(function () {
  "use strict";
  if (window.__swayphicsInsightsInnerMeMounted) return;
  window.__swayphicsInsightsInnerMeMounted = true;

  var API_URL = "https://sqifhribgsqfaxgtobsa.supabase.co/functions/v1/swayphics-ai";
  var SESSION_KEY = "swayphics_innerme_session";
  var MAX_MESSAGE_CHARS = 1400;
  var MAX_HISTORY_MESSAGES = 8;
  var history = [];
  var busy = false;

  function getSessionId() {
    try {
      var stored = window.localStorage.getItem(SESSION_KEY);
      if (typeof stored === "string" && /^[a-f0-9]{32,64}$/i.test(stored)) return stored;
    } catch (_error) {}
    var value = "";
    try {
      if (window.crypto && typeof window.crypto.randomUUID === "function") {
        value = window.crypto.randomUUID().replace(/-/g, "");
      } else if (window.crypto && typeof window.crypto.getRandomValues === "function") {
        var bytes = new Uint8Array(24);
        window.crypto.getRandomValues(bytes);
        value = Array.prototype.map.call(bytes, function (byte) {
          return byte.toString(16).padStart(2, "0");
        }).join("");
      }
    } catch (_error) {}
    if (!/^[a-f0-9]{32,64}$/i.test(value)) return null;
    try { window.localStorage.setItem(SESSION_KEY, value); } catch (_error) {}
    return value;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function appendMessage(log, author, text, kind) {
    var node = el("div", "innerme-message innerme-message--" + kind);
    node.appendChild(el("span", "innerme-message__author", author));
    node.appendChild(el("p", "innerme-message__content", text));
    log.appendChild(node);
    while (log.children.length > 25) log.removeChild(log.firstElementChild);
    log.scrollTop = log.scrollHeight;
    return node;
  }

  function buildContext() {
    var path = window.location.pathname || "/";
    var slug = document.body.getAttribute("data-article-slug") || "";
    return {
      surface: "insights",
      task: "general_chat",
      page: { type: slug ? "article" : path === "/" ? "landing" : "other", path: path },
      resource: slug ? { type: "article", id: slug } : null
    };
  }

  function getErrorMessage(status, payload) {
    if (status === 429) return "You've reached the message limit for now. Please try again later.";
    if (status === 503) return "InnerMe is temporarily unavailable. Please try again later.";
    if (status === 400 || status === 403) return "InnerMe is not connected to this Insights page yet. Please try again later.";
    if (payload && typeof payload.error === "string" && payload.error.length < 220) return payload.error;
    return "I couldn't complete that request. Please try again.";
  }

  function mount() {
    var sessionId = getSessionId();
    if (!document.body || !sessionId) return;

    var root = el("div", "innerme-widget");
    var launcher = el("button", "innerme-launcher", "Ask InnerMe");
    launcher.type = "button";
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-controls", "insights-innerme-panel");

    var panel = el("section", "innerme-panel");
    panel.id = "insights-innerme-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "insights-innerme-title");

    var header = el("header", "innerme-panel__header");
    var headingGroup = el("div", "innerme-panel__heading");
    headingGroup.appendChild(el("span", "innerme-panel__eyebrow", "SWAYPHICS INSIGHTS"));
    var heading = el("h2", "innerme-panel__title", "InnerMe");
    heading.id = "insights-innerme-title";
    headingGroup.appendChild(heading);
    headingGroup.appendChild(el("p", "innerme-panel__subtitle", "A practical business conversation."));

    var actions = el("div", "innerme-panel__actions");
    var reset = el("button", "innerme-panel__text-button", "New chat");
    reset.type = "button";
    reset.setAttribute("aria-label", "Start a new conversation");
    var close = el("button", "innerme-panel__close", "Close");
    close.type = "button";
    close.setAttribute("aria-label", "Close InnerMe");
    actions.appendChild(reset);
    actions.appendChild(close);
    header.appendChild(headingGroup);
    header.appendChild(actions);

    var notice = el(
      "p",
      "innerme-panel__notice",
      "This early Insights connection supports general business questions. It does not yet retrieve article text or current funding opportunities. Do not share passwords, banking details or sensitive personal information."
    );

    var log = el("div", "innerme-panel__messages");
    log.setAttribute("role", "log");
    log.setAttribute("aria-live", "polite");
    log.setAttribute("aria-relevant", "additions text");

    var form = el("form", "innerme-panel__composer");
    var label = el("label", "innerme-panel__label", "Your question");
    label.setAttribute("for", "insights-innerme-message");
    var input = el("textarea", "innerme-panel__input");
    input.id = "insights-innerme-message";
    input.name = "message";
    input.rows = 2;
    input.maxLength = MAX_MESSAGE_CHARS;
    input.required = true;
    input.placeholder = "What would you like help thinking through?";
    input.setAttribute("autocomplete", "off");
    input.setAttribute("maxlength", String(MAX_MESSAGE_CHARS));

    var composerFooter = el("div", "innerme-panel__composer-footer");
    var counter = el("span", "innerme-panel__counter", "0 / " + MAX_MESSAGE_CHARS);
    var send = el("button", "innerme-panel__send", "Send");
    send.type = "submit";
    composerFooter.appendChild(counter);
    composerFooter.appendChild(send);
    form.appendChild(label);
    form.appendChild(input);
    form.appendChild(composerFooter);

    var footer = el(
      "p",
      "innerme-panel__footer",
      "Conversation text remains in this page session. Messages are processed by the Swayphics AI service and subject to its usage limits."
    );

    panel.appendChild(header);
    panel.appendChild(notice);
    panel.appendChild(log);
    panel.appendChild(form);
    panel.appendChild(footer);
    root.appendChild(launcher);
    root.appendChild(panel);
    document.body.appendChild(root);

    appendMessage(
      log,
      "InnerMe",
      "Hello. I can help with general business questions and practical decisions. I cannot yet read the full text of the article you are viewing or retrieve funding-opportunity records.",
      "assistant"
    );

    function openPanel() {
      panel.hidden = false;
      launcher.setAttribute("aria-expanded", "true");
      input.focus();
    }
    function closePanel() {
      panel.hidden = true;
      launcher.setAttribute("aria-expanded", "false");
      launcher.focus();
    }

    launcher.addEventListener("click", function () {
      if (panel.hidden) openPanel();
      else closePanel();
    });
    close.addEventListener("click", closePanel);
    reset.addEventListener("click", function () {
      history = [];
      log.textContent = "";
      appendMessage(
        log,
        "InnerMe",
        "Let's start fresh. I can help with general business questions, but article text and funding-opportunity records are not connected yet.",
        "assistant"
      );
      input.value = "";
      counter.textContent = "0 / " + MAX_MESSAGE_CHARS;
      input.focus();
    });
    input.addEventListener("input", function () {
      counter.textContent = input.value.length + " / " + MAX_MESSAGE_CHARS;
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) closePanel();
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (busy) return;
      var message = input.value.trim();
      if (!message) {
        input.focus();
        return;
      }
      if (message.length > MAX_MESSAGE_CHARS) {
        appendMessage(log, "InnerMe", "Please keep your message under 1,400 characters.", "error");
        return;
      }

      busy = true;
      send.disabled = true;
      input.disabled = true;
      launcher.disabled = true;
      appendMessage(log, "You", message, "user");
      var previousHistory = history.slice(-MAX_HISTORY_MESSAGES);
      var thinking = appendMessage(log, "InnerMe", "Thinking through that...", "thinking");
      input.value = "";
      counter.textContent = "0 / " + MAX_MESSAGE_CHARS;

      var controller = new AbortController();
      var timeout = window.setTimeout(function () { controller.abort(); }, 30000);

      try {
        var response = await window.fetch(API_URL, {
          method: "POST",
          mode: "cors",
          credentials: "omit",
          cache: "no-store",
          redirect: "error",
          referrerPolicy: "strict-origin",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            "x-innerme-session": sessionId
          },
          body: JSON.stringify({
            action: "public_chat",
            message: message,
            history: previousHistory,
            context: buildContext()
          })
        });

        var payload = await response.json().catch(function () { return null; });
        if (!response.ok) throw new Error(getErrorMessage(response.status, payload));

        var answer = payload && typeof payload.answer === "string" ? payload.answer.trim() : "";
        if (!answer) throw new Error("InnerMe returned an empty response. Please try again.");

        if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
        appendMessage(log, "InnerMe", answer, "assistant");
        history = previousHistory.concat([
          { role: "user", content: message },
          { role: "assistant", content: answer }
        ]).slice(-MAX_HISTORY_MESSAGES);
      } catch (error) {
        if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
        var failure = error && error.name === "AbortError"
          ? "That request took too long. Please try again."
          : error && error.message
          ? error.message
          : "InnerMe could not be reached. Please try again.";
        appendMessage(log, "InnerMe", failure, "error");
        input.value = message;
        counter.textContent = input.value.length + " / " + MAX_MESSAGE_CHARS;
      } finally {
        window.clearTimeout(timeout);
        busy = false;
        send.disabled = false;
        input.disabled = false;
        launcher.disabled = false;
        input.focus();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
