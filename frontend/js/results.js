/* CivicConnect — Results Dashboard Rendering */

let currentFilter = "all";
let cachedResultsPayload = null;
let notificationAttemptTimer = null;
let lastAutomaticNotificationKey = "";

function renderProfileChips(profile) {
  const container = document.getElementById("profile-chips");
  if (!container || !profile) return;

  const entries = [
    ["Age", profile.age !== null && profile.age !== undefined ? `${profile.age} yrs` : "Not provided"],
    ["Gender", profile.gender || "Not provided"],
    ["State", profile.state || "Not provided"],
    ["District", profile.district || "Not provided"],
    [
      "Income",
      profile.annual_income !== null && profile.annual_income !== undefined
        ? `₹${Number(profile.annual_income).toLocaleString("en-IN")}`
        : "Not provided",
    ],
    ["Occupation", profile.occupation || "Not provided"],
    ["Residence", profile.residence || "Not provided"],
  ];

  if (profile.category) {
    entries.push(["Category", profile.category]);
  }

  container.innerHTML = entries
    .map(
      ([label, val]) =>
        `<span class="chip"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(val)}</span>`
    )
    .join("");
}

function getStatusBadge(status) {
  if (status === "potential_match") {
    return `<span class="badge badge-match">${escapeHtml(t("statusMatch"))}</span>`;
  }
  if (status === "needs_information") {
    return `<span class="badge badge-missing">${escapeHtml(t("statusMissing"))}</span>`;
  }
  return `<span class="badge badge-fail">${escapeHtml(t("statusFail"))}</span>`;
}

function renderConditionBox(title, items, cssClass) {
  if (!items || items.length === 0) return "";
  return `
    <div class="condition-box ${cssClass}">
      <h4>${escapeHtml(title)}</h4>
      <ul>
        ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>
    </div>
  `;
}

function updateFilterTabLabels(results) {
  const counts = {
    all: results.length,
    potential_match: results.filter((r) => r.status === "potential_match").length,
    needs_information: results.filter((r) => r.status === "needs_information").length,
    not_matching: results.filter((r) => r.status === "not_matching").length,
  };
  const keyMap = {
    all: "tabAll",
    potential_match: "tabMatch",
    needs_information: "tabMissing",
    not_matching: "tabFail",
  };
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    const filterKey = tab.dataset.filter;
    const baseLabel = t(keyMap[filterKey] || "tabAll");
    tab.textContent = `${baseLabel} (${counts[filterKey] ?? 0})`;
  });
}

function populateResultFilterDropdowns(results) {
  const regionFilter = document.getElementById("results-region-filter");
  const categoryFilter = document.getElementById("results-category-filter");

  if (regionFilter) {
    const prev = regionFilter.value || "all";
    const regions = [...new Set(results.map((r) => r.region).filter(Boolean))].sort((a, b) =>
      a === "All India" ? -1 : b === "All India" ? 1 : a.localeCompare(b)
    );
    regionFilter.innerHTML =
      `<option value="all">${escapeHtml(t("allRegionsOption"))}</option>` +
      regions.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join("");
    regionFilter.value = regions.includes(prev) ? prev : "all";
  }

  if (categoryFilter) {
    const prev = categoryFilter.value || "all";
    const categories = [...new Set(results.map((r) => r.category_tag).filter(Boolean))].sort();
    categoryFilter.innerHTML =
      `<option value="all">${escapeHtml(t("allCategoriesOption"))}</option>` +
      categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    categoryFilter.value = categories.includes(prev) ? prev : "all";
  }
}

function renderResultsCards() {
  const listEl = document.getElementById("results-list");
  if (!listEl || !cachedResultsPayload) return;

  const lang = getLanguage();
  const results = cachedResultsPayload.results || [];
  updateFilterTabLabels(results);

  const searchQuery = (document.getElementById("results-search-input")?.value || "")
    .trim()
    .toLowerCase();
  const selectedRegion = document.getElementById("results-region-filter")?.value || "all";
  const selectedCategory = document.getElementById("results-category-filter")?.value || "all";

  const filtered = results.filter((item) => {
    if (currentFilter !== "all" && item.status !== currentFilter) return false;
    if (selectedRegion !== "all" && item.region !== selectedRegion) return false;
    if (selectedCategory !== "all" && item.category_tag !== selectedCategory) return false;
    if (!searchQuery) return true;
    const searchable = [
      item.scheme,
      item.scheme_te,
      item.scheme_hi,
      item.description,
      item.description_te,
      item.description_hi,
      item.category_tag,
      item.region,
      ...(item.documents || []),
      ...(item.documents_te || []),
      ...(item.documents_hi || []),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(searchQuery);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="empty-state"><p>${escapeHtml(
      t("noMatchingSchemes")
    )}</p></div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((item) => {
      const title = pickLocalized(item, "scheme", lang);
      const desc = pickLocalized(item, "description", lang);
      const cat = pickLocalized(item, "category_tag", lang);
      const matched = pickLocalizedList(item, "matched_conditions", lang);
      const missing = pickLocalizedList(item, "missing_information", lang);
      const failed = pickLocalizedList(item, "failed_conditions", lang);
      const notes = pickLocalizedList(item, "manual_verification_notes", lang);
      const docs = pickLocalizedList(item, "documents", lang);
      const expandDocs = item.status !== "not_matching";

      return `
        <article class="result-card ${escapeHtml(item.status)}">
          <div class="result-top">
            <div>
              <div class="result-meta">
                <span class="badge badge-region">${escapeHtml(item.region)}</span>
                ${cat ? `<span class="badge badge-cat">${escapeHtml(cat)}</span>` : ""}
              </div>
              <h3 class="result-title">${escapeHtml(title)}</h3>
            </div>
            <div>${getStatusBadge(item.status)}</div>
          </div>

          <p style="color: var(--text-muted); font-size: 0.94rem;">${escapeHtml(desc)}</p>

          <div class="condition-grid">
            ${renderConditionBox(t("matchedHeading"), matched, "matched")}
            ${renderConditionBox(t("missingHeading"), missing, "missing")}
            ${renderConditionBox(t("failedHeading"), failed, "failed")}
          </div>

          ${renderDocumentsPanel(docs, expandDocs)}

          ${
            notes && notes.length
              ? `<div class="manual-note">
                   <strong>${escapeHtml(t("manualHeading"))}:</strong>
                   ${escapeHtml(notes.join(" • "))}
                 </div>`
              : ""
          }

          <div class="result-actions">
            <a class="btn btn-navy btn-sm" href="scheme.html?id=${item.scheme_id}">
              ${escapeHtml(t("viewDetailsBtn"))}
            </a>
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(item.official_url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(t("applyOfficialBtn"))} ↗
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDashboard(data) {
  cachedResultsPayload = data;
  document.getElementById("results-content").style.display = "block";
  document.getElementById("no-profile-state").style.display = "none";

  renderProfileChips(data.profile);

  const summary = data.summary || {};
  document.getElementById("count-match").textContent = summary.potential_match ?? 0;
  document.getElementById("count-missing").textContent = summary.needs_information ?? 0;
  document.getElementById("count-fail").textContent = summary.not_matching ?? 0;

  populateResultFilterDropdowns(data.results || []);
  renderResultsCards();
}

async function sendEligibilityResults(channel, recipient, button) {
  const status = document.getElementById("results-notification-status");
  recipient = (recipient || "").trim();
  if (!cachedResultsPayload?.profile) {
    status.textContent = "Your eligibility results are unavailable. Please run the check again.";
    return;
  }
  if (!recipient) {
    status.textContent = channel === "email" ? "Enter an email address." : "Enter a mobile number.";
    return;
  }

  if (button) button.disabled = true;
  status.textContent = "Preparing your results…";
  try {
    const headers = { "Content-Type": "application/json" };
    const token = getAuthToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    const response = await fetch("/api/send-results", {
      method: "POST",
      headers,
      body: JSON.stringify({
        channel,
        recipient,
        language: getLanguage(),
        profile: cachedResultsPayload.profile,
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || "Could not prepare your results.");
    if (data.delivered) {
      status.textContent = data.detail;
    } else {
      status.textContent = `${data.detail} Opening your ${channel === "email" ? "mail" : "WhatsApp"} app…`;
      if (data.fallback_url) window.location.assign(data.fallback_url);
    }
  } catch (error) {
    status.textContent = error.message || "Unable to send results.";
  } finally {
    if (button) button.disabled = false;
  }
}

function pdfSafeText(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfText(value, maxLength = 88) {
  const plain = String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, "");
  const words = plain.split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    if (line && `${line} ${word}`.length > maxLength) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function createAcknowledgementPdf() {
  const data = cachedResultsPayload || {};
  const profile = data.profile || {};
  const results = data.results || [];
  const matches = results.filter((item) => item.status === "potential_match");
  const needsInfo = results.filter((item) => item.status === "needs_information");
  const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
  const lines = [
    "CIVICCONNECT | WELFARE ELIGIBILITY SCREENING",
    "ACKNOWLEDGEMENT LETTER",
    `Prepared on: ${today}`,
    "",
    "This letter summarizes an indicative, rule-based screening of the profile submitted to CivicConnect.",
    "It is not an official approval or guarantee of benefits. Final eligibility is decided by the relevant authority.",
    "",
    `Profile: Age ${profile.age ?? "not provided"} | State ${profile.state || "not provided"} | District ${profile.district || "not provided"}`,
    `Screening summary: ${matches.length} potential match(es), ${needsInfo.length} scheme(s) need more information, ${results.filter((item) => item.status === "not_matching").length} criteria not met.`,
    "",
    "POTENTIAL MATCHES AND OFFICIAL PORTALS",
  ];

  if (matches.length) {
    matches.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.scheme}`);
      lines.push(...wrapPdfText(`Official portal: ${item.official_url || "Not listed"}`, 82).map((line) => `   ${line}`));
      if (item.documents?.length) {
        lines.push(...wrapPdfText(`Documents to prepare: ${item.documents.slice(0, 4).join(", ")}`, 82).map((line) => `   ${line}`));
      }
      lines.push("");
    });
  } else {
    lines.push("No scheme currently matches all provided criteria. Review the results for missing details and criteria.");
    lines.push("");
  }

  lines.push("NEXT STEPS");
  lines.push("Review each official portal for current rules, required documents, and application instructions.");
  lines.push("CivicConnect does not submit an application or make decisions on behalf of government departments.");

  const pageLines = [];
  while (lines.length) pageLines.push(lines.splice(0, 49));
  const objects = [];
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
  const pageIds = [];
  pageLines.forEach((page, index) => {
    const pageId = 5 + index * 2;
    const contentId = pageId + 1;
    pageIds.push(`${pageId} 0 R`);
    const commands = page.map((line, lineIndex) => {
      const y = 790 - lineIndex * 15;
      const heading = lineIndex === 0 || lineIndex === 1 || line === "POTENTIAL MATCHES AND OFFICIAL PORTALS" || line === "NEXT STEPS";
      const font = heading ? "F2" : "F1";
      const fontSize = lineIndex === 0 ? 10 : lineIndex === 1 ? 17 : 9.5;
      return `BT /${font} ${fontSize} Tf 48 ${y} Td (${pdfSafeText(line)}) Tj ET`;
    }).join("\n");
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId] = `<< /Length ${commands.length} >>\nstream\n${commands}\nendstream`;
  });
  objects[2] = `<< /Type /Pages /Kids [${pageIds.join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id += 1) {
    pdf += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function downloadAcknowledgementPdf() {
  if (!cachedResultsPayload?.profile) {
    document.getElementById("results-notification-status").textContent = "Your results are unavailable. Run an eligibility check first.";
    return null;
  }
  const blob = createAcknowledgementPdf();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "CivicConnect-Acknowledgement-Letter.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  return blob;
}

async function shareAcknowledgementPdf() {
  const status = document.getElementById("results-notification-status");
  if (!cachedResultsPayload?.profile) {
    status.textContent = "Your results are unavailable. Run an eligibility check first.";
    return;
  }
  const blob = createAcknowledgementPdf();
  const file = typeof File === "undefined" ? null : new File([blob], "CivicConnect-Acknowledgement-Letter.pdf", { type: "application/pdf" });
  if (file && navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ title: "CivicConnect Acknowledgement Letter", files: [file] });
      status.textContent = "Acknowledgement PDF shared.";
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }
  downloadAcknowledgementPdf();
  status.textContent = "PDF sharing is not supported here, so the acknowledgement letter was downloaded. You can attach it in WhatsApp or email.";
}

function previewAcknowledgementLetter() {
  const status = document.getElementById("results-notification-status");
  if (!cachedResultsPayload?.profile) {
    status.textContent = "Your results are unavailable. Run an eligibility check first.";
    return;
  }
  const url = URL.createObjectURL(createAcknowledgementPdf());
  const preview = window.open(url, "_blank", "noopener");
  if (!preview) {
    downloadAcknowledgementPdf();
    status.textContent = "The letter opened as a download because the browser blocked the preview tab.";
  } else {
    status.textContent = "Acknowledgement letter opened in a new tab. Use the PDF viewer to print or save it.";
  }
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}

document.addEventListener("DOMContentLoaded", async () => {
  const resultsContent = document.getElementById("results-content");
  if (!resultsContent) return;

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentFilter = tab.dataset.filter;
      document
        .querySelectorAll(".filter-tab")
        .forEach((btn) => btn.classList.toggle("active", btn === tab));
      renderResultsCards();
    });
  });

  document.getElementById("results-search-input")?.addEventListener("input", renderResultsCards);
  document.getElementById("results-region-filter")?.addEventListener("change", renderResultsCards);
  document.getElementById("results-category-filter")?.addEventListener("change", renderResultsCards);

  const notificationUser = getStoredUser();
  const whatsappInput = document.getElementById("results-recipient");
  const whatsappButton = document.getElementById("send-whatsapp-btn");
  if (notificationUser?.phone && whatsappInput) whatsappInput.value = notificationUser.phone;

  whatsappButton?.addEventListener("click", () => {
    lastAutomaticNotificationKey = `whatsapp:${whatsappInput.value.trim()}`;
    sendEligibilityResults("whatsapp", whatsappInput.value, whatsappButton);
  });
  document.getElementById("share-pdf-btn")?.addEventListener("click", shareAcknowledgementPdf);
  document.getElementById("download-pdf-btn")?.addEventListener("click", () => {
    if (downloadAcknowledgementPdf()) {
      document.getElementById("results-notification-status").textContent = "Acknowledgement letter downloaded as a PDF.";
    }
  });
  document.getElementById("acknowledgement-letter-btn")?.addEventListener("click", previewAcknowledgementLetter);
  whatsappInput?.addEventListener("input", () => {
    window.clearTimeout(notificationAttemptTimer);
    notificationAttemptTimer = window.setTimeout(() => {
      const value = whatsappInput.value.trim();
      const digits = value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) return;
      const attemptKey = `whatsapp:${value}`;
      if (attemptKey === lastAutomaticNotificationKey) return;
      lastAutomaticNotificationKey = attemptKey;
      sendEligibilityResults("whatsapp", value, whatsappButton);
    }, 700);
  });

  window.addEventListener("civicconnect:langchange", () => {
    if (cachedResultsPayload) {
      populateResultFilterDropdowns(cachedResultsPayload.results || []);
      renderResultsCards();
    }
  });

  const storedResults = sessionStorage.getItem("civicconnect_results");
  const storedProfile = sessionStorage.getItem("civicconnect_profile");

  if (storedResults) {
    try {
      const parsed = JSON.parse(storedResults);
      const hasDocumentsAndHi =
        parsed?.results?.length &&
        Array.isArray(parsed.results[0].documents) &&
        typeof parsed.results[0].scheme_hi === "string";
      if (hasDocumentsAndHi || !storedProfile) {
        renderDashboard(parsed);
        return;
      }
    } catch (_) {
      // fall through to re-fetch if profile exists
    }
  }

  if (storedProfile) {
    try {
      const headers = { "Content-Type": "application/json" };
      const token = getAuthToken();
      if (token) headers.Authorization = `Bearer ${token}`;
      const response = await fetch("/api/check-eligibility", {
        method: "POST",
        headers,
        body: storedProfile,
      });
      if (response.ok) {
        const data = await response.json();
        sessionStorage.setItem("civicconnect_results", JSON.stringify(data));
        renderDashboard(data);
        return;
      }
    } catch (_) {
      // show empty state below
    }
  }

  resultsContent.style.display = "none";
  document.getElementById("no-profile-state").style.display = "block";
});
