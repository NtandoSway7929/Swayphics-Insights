(() => {
  const root = document.querySelector(".funding-directory-page");
  if (!root) return;
  const form = document.getElementById("directory-filters");
  const results = document.getElementById("directory-results");
  const count = document.getElementById("directory-count");
  const search = document.getElementById("directory-search");
  const type = document.getElementById("filter-type");
  const status = document.getElementById("filter-status");
  const province = document.getElementById("filter-province");
  const sector = document.getElementById("filter-sector");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  const header = document.querySelector(".insights-header");
  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !expanded);
      if (header) header.classList.toggle("menu-open", !expanded);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
        if (header) header.classList.remove("menu-open");
        menuToggle.focus();
      }
    });
  }
  const statusLabels = {
    "INTAKE-OPEN":"Open","INTAKE-UPCOMING":"Upcoming","INTAKE-ROLLING":"Rolling intake",
    "INTAKE-REGISTRATION":"Registration only","INTAKE-RESTRICTED":"Restricted",
    "INTAKE-CLOSED":"Closed / archive","INTAKE-PAUSED":"Paused","INTAKE-UNKNOWN":"Status unconfirmed"
  };
  let records = [];
  const text = value => String(value ?? "");
  const safe = value => text(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const safeDetailPath = value => typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ? "/funding-business-opportunities/opportunity/?slug=" + encodeURIComponent(value) : "";
  const includes = (record, query) => {
    const searchable = [record.title,record.issuer_name,record.summary,record.opportunity_identifier,
      ...(record.sectors || []),...(record.geographic_labels || []),...(record.applicant_labels || [])].join(" ").toLowerCase();
    return searchable.includes(query);
  };
  function render() {
    const q = search.value.trim().toLowerCase();
    const visible = records.filter(record =>
      (!q || includes(record,q)) &&
      (!type.value || record.opportunity_type === type.value) &&
      (!status.value || record.intake_status === status.value) &&
      (!province.value || (record.geography_scope || []).includes(province.value)) &&
      (!sector.value || (record.sectors || []).includes(sector.value))
    );
    count.textContent = records.length ? visible.length + (visible.length === 1 ? " opportunity" : " opportunities") : "No verified listings published yet";
    if (!visible.length) {
      results.innerHTML = '<div class="directory-empty"><h3>'+(records.length ? "No opportunities match these filters." : "We are preparing the first verified listings.")+'</h3><p>'+(records.length ? "Try clearing one or more filters. A result will only appear here after it has passed the publication checks." : "There are no public opportunities in this directory yet. We would rather publish fewer records with clear evidence than send you towards an expired call, an ineligible tender or an unverified funding claim.")+'</p><a href="/funding-business-opportunities/verification-method/">Read our verification approach</a></div>';
      results.setAttribute("aria-busy","false");
      return;
    }
    results.innerHTML = visible.map(record => {
      const deadline = record.no_fixed_deadline ? "No fixed closing date stated" : (record.closing_date ? "Closes " + safe(record.closing_date) : "Closing date not confirmed");
      const tags = [record.primary_instrument_label,...(record.geographic_labels || []).slice(0,1)].filter(Boolean);
      const detailPath = safeDetailPath(record.slug);
      return '<article class="opportunity-card"><div class="opportunity-card-meta"><span>'+safe(statusLabels[record.intake_status] || "Status unconfirmed")+'</span><span>'+safe(record.opportunity_type_label || "Opportunity")+'</span><span>'+safe(deadline)+'</span></div><h3>'+safe(record.title)+'</h3><p><strong>'+safe(record.issuer_name)+'</strong> · '+safe(record.summary)+'</p><div class="opportunity-card-meta">'+tags.map(tag=>'<span>'+safe(tag)+'</span>').join("")+'<span>Verified '+safe(record.verified_date_label || record.verified_at || "date not stated")+'</span></div>'+(detailPath ? '<p><a href="'+safe(detailPath)+'">View opportunity details</a></p>' : '')+'</article>';
    }).join("");
    results.setAttribute("aria-busy","false");
  }
  form.addEventListener("submit", event => { event.preventDefault(); render(); });
  form.addEventListener("reset", () => requestAnimationFrame(render));
  [search,type,status,province,sector].forEach(control => control.addEventListener("change",render));
  search.addEventListener("input",render);
  fetch("/data/funding-opportunities.json",{headers:{"Accept":"application/json"}})
    .then(response => { if (!response.ok) throw new Error("No public directory data"); return response.json(); })
    .then(payload => {
      records = (Array.isArray(payload) ? payload : payload.records || [])
        .filter(record => record.publication_status === "PUB-PUBLISHED" && record.publicly_publishable === true);
      render();
    })
    .catch(() => {
      records = [];
      render();
    });
})();
