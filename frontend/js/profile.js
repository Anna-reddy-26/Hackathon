/* CivicConnect — Citizen Profile Form Handling */

const TELANGANA_DISTRICTS = [
  "Hyderabad",
  "Rangareddy",
  "Medchal-Malkajgiri",
  "Warangal",
  "Hanumakonda",
  "Karimnagar",
  "Nizamabad",
  "Khammam",
  "Nalgonda",
  "Mahabubnagar",
  "Adilabad",
  "Siddipet",
  "Sangareddy",
  "Nirmal",
  "Suryapet",
];

function updateDistrictDatalist(stateValue) {
  const datalist = document.getElementById("district-suggestions");
  if (!datalist) return;
  if (stateValue === "Telangana") {
    datalist.innerHTML = TELANGANA_DISTRICTS.map(
      (d) => `<option value="${escapeHtml(d)}"></option>`
    ).join("");
  } else {
    datalist.innerHTML = "";
  }
}

function getProfileFromForm() {
  const ageRaw = document.getElementById("age").value.trim();
  const incomeRaw = document.getElementById("annual_income").value.trim();
  const residenceChecked = document.querySelector('input[name="residence"]:checked');

  return {
    age: ageRaw === "" ? null : Number(ageRaw),
    gender: document.getElementById("gender").value || null,
    state: document.getElementById("state").value || null,
    district: document.getElementById("district").value.trim() || null,
    annual_income: incomeRaw === "" ? null : Number(incomeRaw),
    occupation: document.getElementById("occupation").value || null,
    residence: residenceChecked ? residenceChecked.value : null,
    category: document.getElementById("category").value || null,
  };
}

function populateForm(profile) {
  if (!profile) return;
  document.getElementById("age").value = profile.age ?? "";
  document.getElementById("gender").value = profile.gender ?? "";
  document.getElementById("state").value = profile.state ?? "";
  updateDistrictDatalist(profile.state ?? "");
  document.getElementById("district").value = profile.district ?? "";
  document.getElementById("annual_income").value = profile.annual_income ?? "";
  document.getElementById("occupation").value = profile.occupation ?? "";
  document.getElementById("category").value = profile.category ?? "";

  document.querySelectorAll('input[name="residence"]').forEach((radio) => {
    radio.checked = radio.value === profile.residence;
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("profile-form");
  if (!form) return;

  const signedInUser = await fetchCurrentUser();
  if (!signedInUser) {
    window.location.replace("auth.html?next=profile.html");
    return;
  }

  const stateSelect = document.getElementById("state");
  const sampleBtn = document.getElementById("fill-sample-btn");
  const clearBtn = document.getElementById("clear-form-btn");
  const submitBtn = document.getElementById("submit-profile-btn");
  const errorBox = document.getElementById("form-error");

  // Restore previous profile if user clicked "Edit Citizen Profile" or is signed in
  try {
    const saved = sessionStorage.getItem("civicconnect_profile");
    if (saved) {
      populateForm(JSON.parse(saved));
    } else {
      const storedUser = getStoredUser();
      if (storedUser?.last_profile) {
        populateForm(storedUser.last_profile);
      } else if (storedUser?.state) {
        stateSelect.value = storedUser.state;
        updateDistrictDatalist(storedUser.state);
      }
    }
  } catch (_) {
    // ignore storage errors
  }

  stateSelect.addEventListener("change", (e) => {
    updateDistrictDatalist(e.target.value);
  });

  if (sampleBtn) {
    sampleBtn.addEventListener("click", () => {
      populateForm({
        age: 65,
        gender: "Female",
        state: "Telangana",
        district: "Hyderabad",
        annual_income: 120000,
        occupation: "Unemployed",
        residence: "Urban",
        category: "General",
      });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      form.reset();
      updateDistrictDatalist("");
      sessionStorage.removeItem("civicconnect_profile");
      sessionStorage.removeItem("civicconnect_results");
      if (errorBox) errorBox.style.display = "none";
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (errorBox) errorBox.style.display = "none";

    const profile = getProfileFromForm();
    if (profile.age !== null && (profile.age < 0 || profile.age > 120)) {
      errorBox.textContent = "Please enter a valid age between 0 and 120.";
      errorBox.style.display = "block";
      return;
    }
    if (profile.annual_income !== null && profile.annual_income < 0) {
      errorBox.textContent = "Annual family income cannot be negative.";
      errorBox.style.display = "block";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = t("checkingBtn");

    try {
      const headers = { "Content-Type": "application/json" };
      const token = getAuthToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const response = await fetch("/api/check-eligibility", {
        method: "POST",
        headers,
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }

      const data = await response.json();
      sessionStorage.setItem("civicconnect_profile", JSON.stringify(profile));
      sessionStorage.setItem("civicconnect_results", JSON.stringify(data));
      window.location.href = "results.html";
    } catch (err) {
      errorBox.textContent =
        "Could not connect to the CivicConnect API. Make sure the FastAPI server is running.";
      errorBox.style.display = "block";
      submitBtn.disabled = false;
      submitBtn.textContent = t("submitBtn");
    }
  });
});
