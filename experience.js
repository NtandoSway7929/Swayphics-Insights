(function () {
  "use strict";

  function track(name, parameters) {
    if (typeof window.swayphicsInsightsTrack === "function") {
      window.swayphicsInsightsTrack(name, parameters || {});
    }
  }

  function normaliseSearchText(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }

  function searchWords(value) {
    var ignored = { a: true, an: true, and: true, are: true, can: true, do: true, for: true, how: true, in: true, is: true, my: true, of: true, on: true, the: true, to: true, what: true, with: true, your: true };
    var words = normaliseSearchText(value).split(" ").filter(function (word) {
      return word.length > 1 && !ignored[word];
    });
    return words.length ? words : normaliseSearchText(value).split(" ").filter(Boolean);
  }

  var search = document.getElementById("insights-search");
  if (search) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-insights-card]"));
    var resultCount = document.getElementById("insights-search-count");
    var emptyState = document.getElementById("insights-search-empty");
    var activeDiscoveryTopic = null;
    var discoveryResult = null;
    var discoveryPrimaryLink = null;
    var discoverySummary = null;
    var discoveryKicker = null;
    var discoverySecondaryRow = null;
    var discoverySecondaryLink = null;
    var discoveryEmptyHeading = null;
    var discoveryEmptyCopy = null;

    var discoveryTopics = [
      { id: "cash-flow", label: "Cash flow", query: "cash flow" },
      { id: "sales", label: "Sales and enquiries", query: "sales conversion" },
      { id: "customers", label: "Customer experience", query: "customer experience" },
      { id: "visibility", label: "Search visibility", query: "Google" },
      { id: "funding", label: "Funding readiness", query: "funding" }
    ];

    function buildDiscovery() {
      var searchContainer = search.closest(".article-search");
      if (!searchContainer || !searchContainer.parentNode || !cards.length) return;

      var section = document.createElement("section");
      section.className = "insights-discovery";
      section.setAttribute("aria-labelledby", "insights-discovery-title");

      var intro = document.createElement("div");
      intro.className = "insights-discovery-intro";
      var heading = document.createElement("h3");
      heading.id = "insights-discovery-title";
      heading.textContent = "What are you working through?";
      var description = document.createElement("p");
      description.textContent = "Choose a business priority to surface relevant guides, or search in your own words.";
      intro.appendChild(heading);
      intro.appendChild(description);

      var controls = document.createElement("div");
      controls.className = "insights-discovery-topics";
      controls.setAttribute("role", "group");
      controls.setAttribute("aria-label", "Choose a business priority");

      discoveryTopics.forEach(function (topic) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "insights-discovery-topic";
        button.textContent = topic.label;
        button.setAttribute("data-discovery-topic", topic.id);
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", function () {
          activeDiscoveryTopic = topic.id;
          search.value = topic.query;
          syncDiscoveryTopicState();
          runSearch();
          trackSearchDemand();
        });
        controls.appendChild(button);
      });

      var result = document.createElement("div");
      result.className = "insights-discovery-result";
      result.hidden = true;
      result.setAttribute("aria-live", "polite");
      result.setAttribute("aria-atomic", "true");

      discoveryKicker = document.createElement("p");
      discoveryKicker.className = "insights-discovery-kicker";
      discoveryKicker.textContent = "A useful starting point";

      discoveryPrimaryLink = document.createElement("a");
      discoveryPrimaryLink.className = "insights-discovery-primary";
      discoveryPrimaryLink.href = "#latest";

      discoverySummary = document.createElement("p");
      discoverySummary.className = "insights-discovery-summary";

      discoverySecondaryRow = document.createElement("p");
      discoverySecondaryRow.className = "insights-discovery-secondary";
      discoverySecondaryRow.appendChild(document.createTextNode("Continue with "));
      discoverySecondaryLink = document.createElement("a");
      discoverySecondaryRow.appendChild(discoverySecondaryLink);

      discoveryEmptyHeading = document.createElement("p");
      discoveryEmptyHeading.className = "insights-discovery-empty-heading";
      discoveryEmptyHeading.textContent = "No close matches yet";
      discoveryEmptyCopy = document.createElement("p");
      discoveryEmptyCopy.className = "insights-discovery-summary";
      discoveryEmptyCopy.textContent = "Try a broader keyword or choose another business priority.";

      result.appendChild(discoveryKicker);
      result.appendChild(discoveryPrimaryLink);
      result.appendChild(discoverySummary);
      result.appendChild(discoverySecondaryRow);
      result.appendChild(discoveryEmptyHeading);
      result.appendChild(discoveryEmptyCopy);

      section.appendChild(intro);
      section.appendChild(controls);
      section.appendChild(result);
      searchContainer.parentNode.insertBefore(section, searchContainer);
      discoveryResult = result;
    }

    function syncDiscoveryTopicState() {
      document.querySelectorAll("[data-discovery-topic]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.getAttribute("data-discovery-topic") === activeDiscoveryTopic));
      });
    }

    function rankVisibleCards(query) {
      var words = searchWords(query);
      return cards.filter(function (card) {
        return !card.hidden;
      }).map(function (card, index) {
        var titleLink = card.querySelector("h3 a");
        var titleText = normaliseSearchText(titleLink ? titleLink.textContent : "");
        var bodyText = normaliseSearchText((card.getAttribute("data-search-text") || "") + " " + card.textContent);
        var score = 0;

        words.forEach(function (word) {
          if (titleText.indexOf(word) !== -1) score += 4;
          else if (bodyText.indexOf(word) !== -1) score += 1;
        });

        if (activeDiscoveryTopic) score += 1;
        return { card: card, score: score, index: index };
      }).filter(function (entry) {
        return entry.score > 0;
      }).sort(function (a, b) {
        return b.score - a.score || a.index - b.index;
      });
    }

    function updateDiscovery(query) {
      if (!discoveryResult) return;
      if (!query) {
        discoveryResult.hidden = true;
        return;
      }

      discoveryResult.hidden = false;
      var ranked = rankVisibleCards(query);
      var hasMatches = ranked.length > 0;
      discoveryKicker.hidden = !hasMatches;
      discoveryPrimaryLink.hidden = !hasMatches;
      discoverySummary.hidden = !hasMatches;
      discoverySecondaryRow.hidden = !hasMatches || ranked.length < 2;
      discoveryEmptyHeading.hidden = hasMatches;
      discoveryEmptyCopy.hidden = hasMatches;

      if (!hasMatches) return;

      discoveryKicker.textContent = activeDiscoveryTopic
        ? "A useful starting point for this priority"
        : "A useful starting point from your search";

      var primaryCard = ranked[0].card;
      var primaryTitle = primaryCard.querySelector("h3 a");
      var primarySummary = primaryCard.querySelector(".featured-read-copy p, .story-copy p, p");
      var primaryCategory = primaryCard.querySelector(".story-category");

      discoveryPrimaryLink.textContent = primaryTitle ? primaryTitle.textContent.trim() : "Read the suggested guide";
      discoveryPrimaryLink.setAttribute("href", primaryTitle ? primaryTitle.getAttribute("href") : "#latest");
      discoverySummary.textContent = primarySummary ? primarySummary.textContent.trim() : "This guide is relevant to the topic you are exploring.";
      if (primaryCategory && primaryCategory.textContent.trim()) {
        discoverySummary.textContent = primaryCategory.textContent.trim() + " · " + discoverySummary.textContent;
      }

      if (ranked.length > 1) {
        var secondaryTitle = ranked[1].card.querySelector("h3 a");
        if (secondaryTitle) {
          discoverySecondaryLink.textContent = secondaryTitle.textContent.trim();
          discoverySecondaryLink.setAttribute("href", secondaryTitle.getAttribute("href"));
        } else {
          discoverySecondaryRow.hidden = true;
        }
      }
    }

    function runSearch() {
      var query = search.value.trim();
      var words = searchWords(query);
      var visible = 0;

      cards.forEach(function (card) {
        var text = normaliseSearchText((card.getAttribute("data-search-text") || "") + " " + card.textContent);
        var matches = !query || words.every(function (word) { return text.indexOf(word) !== -1; });
        card.hidden = !matches;
        if (matches) visible += 1;
      });

      if (resultCount) {
        resultCount.textContent = query ? visible + (visible === 1 ? " matching article" : " matching articles") : "All articles";
      }
      if (emptyState) emptyState.hidden = visible !== 0;
      updateDiscovery(query);
    }

    buildDiscovery();
    search.addEventListener("input", function () {
      activeDiscoveryTopic = null;
      syncDiscoveryTopicState();
      runSearch();
    });

    // Record only a general topic category and result count. Never send raw search text.
    var lastTrackedQuery = "";
    function classifySearchTopic(query) {
      if (/google|maps|business profile|local search|visibility|seo|near me/.test(query)) return "google_visibility";
      if (/review|rating|reputation|feedback/.test(query)) return "reviews_reputation";
      if (/brand|branding|logo|identity/.test(query)) return "branding_identity";
      if (/website|web design|mobile|ecommerce|e-commerce|online store|pages/.test(query)) return "websites";
      if (/marketing|advertis|promot|customer|lead|sales/.test(query)) return "marketing_growth";
      if (/whatsapp|facebook|instagram|tiktok|social/.test(query)) return "social_and_messaging";
      if (/cash|payment|invoice|working capital|forecast/.test(query)) return "cash_flow";
      if (/fund|finance|budget|profit|record keeping/.test(query)) return "finance_readiness";
      return "other";
    }

    function trackSearchDemand() {
      var query = search.value.trim().toLowerCase();
      if (!query || query === lastTrackedQuery) return;
      lastTrackedQuery = query;
      var visible = cards.filter(function (card) { return !card.hidden; }).length;
      track("insights_internal_search", {
        topic_category: classifySearchTopic(query),
        result_count: visible,
        results_found: visible > 0
      });
    }

    search.addEventListener("change", trackSearchDemand);
    search.addEventListener("keydown", function (event) {
      if (event.key === "Enter") trackSearchDemand();
    });
  }

  function initReadingProgress() {
    var articleSlug = document.body.getAttribute("data-article-slug");
    var content = document.querySelector(".article-content");
    if (!articleSlug || !content) return;

    var progress = document.createElement("div");
    progress.className = "insights-reading-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", "Article reading progress");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", "0");
    progress.setAttribute("aria-valuetext", "0% of article read");

    var fill = document.createElement("span");
    progress.appendChild(fill);
    document.body.appendChild(progress);

    var contentTop = 0;
    var contentHeight = 1;
    var frameRequested = false;

    function measureArticle() {
      contentTop = content.getBoundingClientRect().top + window.scrollY;
      contentHeight = Math.max(content.scrollHeight, 1);
      updateProgress();
    }

    function updateProgress() {
      frameRequested = false;
      var viewedDistance = window.scrollY + window.innerHeight - contentTop;
      var percent = Math.max(0, Math.min(100, Math.round((viewedDistance / contentHeight) * 100)));
      fill.style.transform = "scaleX(" + (percent / 100) + ")";
      progress.setAttribute("aria-valuenow", String(percent));
      progress.setAttribute("aria-valuetext", percent + "% of article read");
    }

    function scheduleProgressUpdate() {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(updateProgress);
    }

    window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
    window.addEventListener("resize", measureArticle);
    window.addEventListener("load", measureArticle);
    measureArticle();
  }

  function initMotion() {
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    var revealTargets = Array.prototype.slice.call(document.querySelectorAll([
      ".publication-intro", ".section-heading", ".featured-read-card", ".insights-tool-promo",
      ".insights-discovery", ".division-entry", ".story-row", ".newsletter-signup-inner",
      ".practical-resources .resource-card", ".article-header", ".article-feature-image",
      ".article-content > h2", ".article-content > h3", ".article-content > figure",
      ".article-service-next-step", ".article-sources", ".article-related", ".presence-support"
    ].join(",")));

    if (!revealTargets.length) return;
    document.documentElement.classList.add("insights-motion-ready");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });

    revealTargets.forEach(function (element, index) {
      element.classList.add("insights-reveal");
      element.style.setProperty("--insights-motion-delay", (index % 4) * 45 + "ms");
      observer.observe(element);
    });
  }

  var articleSlug = document.body.getAttribute("data-article-slug");
  if (articleSlug) {
    var activeSeconds = 0;
    var lastTick = Date.now();
    var engagedSent = false;
    window.setInterval(function () {
      var now = Date.now();
      if (!document.hidden) activeSeconds += Math.max(0, Math.min(5, (now - lastTick) / 1000));
      lastTick = now;
      if (!engagedSent && activeSeconds >= 25) {
        engagedSent = true;
        track("insights_article_engaged", { article_slug: articleSlug, reading_time_band: "25_seconds" });
      }
    }, 5000);

    var scrollMilestones = [50, 90];
    var reached = {};
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        var total = document.documentElement.scrollHeight - window.innerHeight;
        if (total <= 0) return;
        var percent = Math.round((window.scrollY / total) * 100);
        scrollMilestones.forEach(function (milestone) {
          if (!reached[milestone] && percent >= milestone) {
            reached[milestone] = true;
            track("insights_read_progress", { article_slug: articleSlug, scroll_percent: milestone });
          }
        });
      });
    }, { passive: true });
  }

  document.querySelectorAll("[data-insights-video]").forEach(function (link) {
    link.addEventListener("click", function () {
      track("insights_video_open", {
        article_slug: articleSlug || "resource_centre",
        video_id: link.getAttribute("data-insights-video") || "unknown"
      });
    });
  });

  document.querySelectorAll("[data-insights-track]").forEach(function (element) {
    element.addEventListener("click", function () {
      track(element.getAttribute("data-insights-track"), { source: articleSlug || "insights_home" });
    });
  });

  var shareButton = document.querySelector("[data-insights-share]");
  var shareStatus = document.querySelector("[data-insights-share-status]");
  if (shareButton) {
    shareButton.addEventListener("click", async function () {
      var shareData = {
        title: document.title,
        text: document.querySelector('meta[name="description"]')?.content || "Read this Swayphics Insights guide.",
        url: window.location.href.split("#")[0]
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
          track("insights_article_share", { article_slug: articleSlug || "unknown", share_method: "native" });
          if (shareStatus) shareStatus.textContent = "Share sheet opened.";
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareData.url);
          track("insights_article_share", { article_slug: articleSlug || "unknown", share_method: "copy_link" });
          if (shareStatus) shareStatus.textContent = "Article link copied.";
        } else if (shareStatus) {
          shareStatus.textContent = "Copy this page address from your browser to share it.";
        }
      } catch (error) {
        if (error && error.name !== "AbortError" && shareStatus) {
          shareStatus.textContent = "Sharing was unavailable. You can copy this page address from your browser.";
        }
      }
    });
  }

  initReadingProgress();
  initMotion();
})();