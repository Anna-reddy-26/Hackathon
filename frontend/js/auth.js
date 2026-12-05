/* CivicConnect — Citizen Sign In & Registration Handling */

function showAuthFeedback(message, isError = true) {
  const box = document.getElementById("auth-feedback");
  if (!box) return;
  box.textContent = message;
  box.style.display = "block";
  if (isError) {
    box.style.background = "var(--fail-bg)";
    box.style.borderColor = "var(--fail-border)";
    box.style.borderLeftColor = "#ef4444";
    box.style.color = "var(--fail-text)";
  } else {
    box.style.background = "var(--match-bg)";
    box.style.borderColor = "var(--match-border)";
    box.style.borderLeftColor = "#10b981";
    box.style.color = "var(--match-text)";
  }
}

function hideAuthFeedback() {
  const box = document.getElementById("auth-feedback");
  if (box) box.style.display = "none";
}

function redirectToRequestedPage(user) {
  const next = new URLSearchParams(window.location.search).get("next");
  if (!user || next !== "profile.html") return false;
  window.location.replace("profile.html");
  return true;
}

function renderSignedInView(user) {
  const signedInCard = document.getElementById("auth-signed-in-card");
  const formsCard = document.getElementById("auth-forms-card");
  if (!signedInCard || !formsCard) return;

  if (!user) {
    signedInCard.style.display = "none";
    formsCard.style.display = "block";
    return;
  }

  signedInCard.style.display = "block";
  formsCard.style.display = "none";

  document.getElementById("account-welcome-name").textContent = user.full_name;
  document.getElementById("account-email-text").textContent =
    user.state ? `${user.email} • ${user.state}` : user.email;

  const savedBox = document.getElementById("account-saved-profile-box");
  const chipsEl = document.getElementById("account-saved-profile-chips");
  const viewResultsBtn = document.getElementById("load-saved-results-btn");

  if (user.last_profile && Object.values(user.last_profile).some((v) => v !== null && v !== "")) {
    savedBox.style.display = "block";
    viewResultsBtn.style.display = "inline-flex";
    const p = user.last_profile;
    const parts = [];
    if (p.age !== null && p.age !== undefined) parts.push(["Age", `${p.age} yrs`]);
    if (p.gender) parts.push(["Gender", p.gender]);
    if (p.state) parts.push(["State", p.state]);
    if (p.annual_income !== null && p.annual_income !== undefined) {
      parts.push(["Income", `₹${Number(p.annual_income).toLocaleString("en-IN")}`]);
    }
    if (p.occupation) parts.push(["Occupation", p.occupation]);
    if (p.residence) parts.push(["Residence", p.residence]);
    if (p.category) parts.push(["Category", p.category]);

    chipsEl.innerHTML = parts
      .map(([k, v]) => `<span class="chip"><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</span>`)
      .join("");

    sessionStorage.setItem("civicconnect_profile", JSON.stringify(p));
  } else {
    savedBox.style.display = "none";
    viewResultsBtn.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  if (!loginForm || !registerForm) return;

  // Tab switching
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.authTab;
      document
        .querySelectorAll(".auth-tab")
        .forEach((btn) => btn.classList.toggle("active", btn === tab));
      loginForm.style.display = target === "login" ? "block" : "none";
      registerForm.style.display = target === "register" ? "block" : "none";
      hideAuthFeedback();
    });
  });

  // Check current session
  const currentUser = await fetchCurrentUser();
  const returnNotice = document.getElementById("auth-return-notice");
  if (new URLSearchParams(window.location.search).get("next") === "profile.html" && returnNotice) {
    returnNotice.style.display = "block";
  }
  if (redirectToRequestedPage(currentUser)) return;
  renderSignedInView(currentUser);

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAuthFeedback();
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
      showAuthFeedback(t("authErrorRequired"));
      return;
    }

    const btn = document.getElementById("login-submit-btn");
    btn.disabled = true;
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Sign in failed.");
      }
      saveAuthSession(data.token, data.user);
      if (data.user?.last_profile) {
        sessionStorage.setItem("civicconnect_profile", JSON.stringify(data.user.last_profile));
        sessionStorage.removeItem("civicconnect_results");
      }
      if (redirectToRequestedPage(data.user)) return;
      renderSignedInView(data.user);
    } catch (err) {
      showAuthFeedback(err.message || "Unable to sign in.");
    } finally {
      btn.disabled = false;
    }
  });

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAuthFeedback();
    const full_name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const phone = document.getElementById("reg-phone").value.trim() || null;
    const password = document.getElementById("reg-password").value;
    const state = document.getElementById("reg-state").value || null;

    if (!full_name || !email || password.length < 6) {
      showAuthFeedback(t("authErrorRegister"));
      return;
    }

    const btn = document.getElementById("register-submit-btn");
    btn.disabled = true;
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name, email, phone, password, state }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Registration failed.");
      }
      saveAuthSession(data.token, data.user);
      if (redirectToRequestedPage(data.user)) return;
      renderSignedInView(data.user);
    } catch (err) {
      showAuthFeedback(err.message || "Unable to register account.");
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById("account-logout-btn")?.addEventListener("click", async () => {
    await logoutUser();
    renderSignedInView(null);
  });

  document.getElementById("load-saved-results-btn")?.addEventListener("click", () => {
    window.location.href = "results.html";
  });
});
