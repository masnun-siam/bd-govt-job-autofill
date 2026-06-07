// ============================================================
// District and Upazila data from the Teletalk form
// ============================================================

const DISTRICTS = [
  { code: "11", name: "Barguna" }, { code: "12", name: "Barishal" },
  { code: "13", name: "Bhola" }, { code: "14", name: "Jhalokati" },
  { code: "15", name: "Patuakhali" }, { code: "16", name: "Pirojpur" },
  { code: "20", name: "Bandarban" }, { code: "21", name: "Brahmanbaria" },
  { code: "22", name: "Chandpur" }, { code: "23", name: "Chattogram" },
  { code: "24", name: "Comilla" }, { code: "25", name: "Cox's Bazar" },
  { code: "26", name: "Feni" }, { code: "27", name: "Khagrachhari" },
  { code: "28", name: "Lakshmipur" }, { code: "29", name: "Noakhali" },
  { code: "30", name: "Rangamati" }, { code: "31", name: "Dhaka" },
  { code: "32", name: "Faridganj" }, { code: "33", name: "Gazipur" },
  { code: "34", name: "Gopalganj" }, { code: "35", name: "Jamalpur" },
  { code: "36", name: "Kishoreganj" }, { code: "37", name: "Madaripur" },
  { code: "38", name: "Manikganj" }, { code: "39", name: "Munshiganj" },
  { code: "40", name: "Dhaka" }, { code: "41", name: "Mymensingh" },
  { code: "42", name: "Narayanganj" }, { code: "43", name: "Narsingdi" },
  { code: "44", name: "Netrakona" }, { code: "45", name: "Rajbari" },
  { code: "46", name: "Shariatpur" }, { code: "47", name: "Sherpur" },
  { code: "48", name: "Tangail" }, { code: "49", name: "Kurigram" },
  { code: "50", name: "Lalmonirhat" }, { code: "51", name: "Nilphamari" },
  { code: "52", name: "Pabna" }, { code: "53", name: "Rangpur" },
  { code: "54", name: "Sirajganj" }, { code: "55", name: "Dinajpur" },
  { code: "56", name: "Gaibandha" }, { code: "57", name: "Thakurgaon" },
  { code: "58", name: "Bogura" }, { code: "59", name: "Chapainawabganj" },
  { code: "60", name: "Joypurhat" }, { code: "61", name: "Naogaon" },
  { code: "62", name: "Natore" }, { code: "63", name: "Nawabganj" },
  { code: "64", name: "Rajshahi" }, { code: "65", name: "Chuadanga" },
  { code: "66", name: "Jessore" }, { code: "67", name: "Jhenaidah" },
  { code: "68", name: "Khulna" }, { code: "69", name: "Kushtia" },
  { code: "70", name: "Magura" }, { code: "71", name: "Meherpur" },
  { code: "72", name: "Narail" }, { code: "73", name: "Satkhira" },
  { code: "74", name: "Bagerhat" }, { code: "75", name: "Jhalakathi" },
  { code: "76", name: "Sylhet" }, { code: "77", name: "Habiganj" },
  { code: "78", name: "Moulvibazar" }, { code: "79", name: "Sunamganj" },
  { code: "80", name: "Netrokona" },
];

const ALL_UPAZILAS = [
  { dist_code: "11", dist_name: "Barguna", thana_code: "01", thana_name: "Amtali" },
  { dist_code: "11", dist_name: "Barguna", thana_code: "02", thana_name: "Bamna" },
  { dist_code: "11", dist_name: "Barguna", thana_code: "03", thana_name: "Barguna Sadar" },
  { dist_code: "11", dist_name: "Barguna", thana_code: "04", thana_name: "Betagi" },
  { dist_code: "11", dist_name: "Barguna", thana_code: "05", thana_name: "Patharghata" },
  { dist_code: "11", dist_name: "Barguna", thana_code: "06", thana_name: "Taltali" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "07", thana_name: "Agailjhara" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "08", thana_name: "Babuganj" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "09", thana_name: "Bakerganj" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "10", thana_name: "Banaripara" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "11", thana_name: "Barishal Sadar" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "12", thana_name: "Gournadi" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "13", thana_name: "Hijla" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "14", thana_name: "Mehendiganj" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "15", thana_name: "Muladi" },
  { dist_code: "12", dist_name: "Barishal", thana_code: "16", thana_name: "Wazirpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "26", thana_name: "Adabor" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "27", thana_name: "Badda" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "28", thana_name: "Banani" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "29", thana_name: "Bangsal" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "30", thana_name: "Bayazid Bostami" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "31", thana_name: "Cantonment" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "32", thana_name: "Chowkbazar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "33", thana_name: "Dakkhinkhan" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "34", thana_name: "Demra" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "35", thana_name: "Dhanmondi" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "36", thana_name: "Dohar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "37", thana_name: "Gendaria" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "38", thana_name: "Gulshan" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "39", thana_name: "Hazaribag" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "40", thana_name: "Jatrabari" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "41", thana_name: "Kadamtali" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "42", thana_name: "Kafrul" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "43", thana_name: "Keraniganj" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "44", thana_name: "Khilgaon" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "45", thana_name: "Khilkhet" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "46", thana_name: "Kotwali" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "47", thana_name: "Lalbag" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "48", thana_name: "Mirpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "49", thana_name: "Mohammadpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "50", thana_name: "Motijheel" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "51", thana_name: "Newmarket" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "52", thana_name: "Pallabi" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "53", thana_name: "Paltan" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "54", thana_name: "Ramna" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "55", thana_name: "Rampura" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "56", thana_name: "Sabujbagh" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "57", thana_name: "Savar" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "58", thana_name: "Shah Ali" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "59", thana_name: "Shahbagh" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "60", thana_name: "Shahjahanpur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "61", thana_name: "Shyamoli" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "62", thana_name: "Sutrapur" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "63", thana_name: "Tejgaon" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "64", thana_name: "Uttara" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "65", thana_name: "Uttarkhan" },
  { dist_code: "40", dist_name: "Dhaka", thana_code: "66", thana_name: "Zafarabad" },
];

// ============================================================
// Fields that toggle visibility
// ============================================================

const FIELDS_TO_SAVE = [
  "name", "name_bn", "father", "father_bn", "mother", "mother_bn", "dob",
  "religion", "gender", "marital_status", "spouse_name",
  "mobile", "email", "quota", "quota_details", "dep_status",
  "present_careof", "present_village", "present_district", "present_upazila",
  "present_post", "present_postcode",
  "same_as_present",
  "permanent_careof", "permanent_village", "permanent_district",
  "permanent_upazila", "permanent_post", "permanent_postcode",
  "ssc_exam", "ssc_roll", "ssc_board", "ssc_group", "ssc_result_type", "ssc_result", "ssc_year",
  "hsc_exam", "hsc_roll", "hsc_board", "hsc_group", "hsc_result_type", "hsc_result", "hsc_year",
  "gra_exam", "gra_institute", "gra_year", "gra_subject", "gra_result_type", "gra_result", "gra_duration",
];

// ============================================================
// DOM Helpers
// ============================================================

function $(id) { return document.getElementById(id); }

function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }

function setStatus(msg, type = "info") {
  const el = $("status");
  el.textContent = msg;
  el.className = "status " + type;
  if (type === "success" || type === "error") {
    setTimeout(() => { el.textContent = ""; el.className = "status"; }, 3000);
  }
}

// ============================================================
// Populate district dropdowns
// ============================================================

function populateDistricts(selectId) {
  const sel = $(selectId);
  while (sel.firstChild) sel.removeChild(sel.firstChild);
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "-- Select District --";
  sel.appendChild(placeholder);
  DISTRICTS.forEach(d => {
    const opt = document.createElement("option");
    opt.value = d.code;
    opt.textContent = d.name;
    sel.appendChild(opt);
  });
}

function populateUpazilas(districtCode, selectId) {
  const sel = $(selectId);
  while (sel.firstChild) sel.removeChild(sel.firstChild);
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "-- Select Upazila --";
  sel.appendChild(placeholder);
  if (!districtCode) return;
  ALL_UPAZILAS.filter(u => u.dist_code === districtCode).forEach(u => {
    const opt = document.createElement("option");
    opt.value = u.thana_code;
    opt.textContent = u.thana_name;
    sel.appendChild(opt);
  });
}

// ============================================================
// Load saved settings
// ============================================================

async function loadSettings() {
  const data = await chrome.storage.sync.get("teletalkData");
  const saved = data.teletalkData || {};
  FIELDS_TO_SAVE.forEach(id => {
    const el = $(id);
    if (!el) return;
    if (el.type === "checkbox") {
      el.checked = saved[id] !== undefined ? saved[id] : (id === "same_as_present");
    } else {
      el.value = saved[id] || "";
    }
  });
  // Trigger UI updates
  toggleSpouseField();
  togglePermFields();
  toggleResultField("ssc_result_type", "sscResultLabel");
  toggleResultField("hsc_result_type", "hscResultLabel");
  toggleResultField("gra_result_type", "graResultLabel");
  toggleQuotaDetails();
  // Populate upazilas if districts were saved
  if (saved.present_district) populateUpazilas(saved.present_district, "present_upazila");
  if (saved.permanent_district) populateUpazilas(saved.permanent_district, "permanent_upazila");
}

// ============================================================
// Save settings
// ============================================================

function saveSettings() {
  const data = {};
  FIELDS_TO_SAVE.forEach(id => {
    const el = $(id);
    if (!el) return;
    data[id] = el.type === "checkbox" ? el.checked : el.value;
  });
  chrome.storage.sync.set({ teletalkData: data });
  setStatus("✅ Settings saved!", "success");
}

// ============================================================
// UI Toggles
// ============================================================

function toggleSpouseField() {
  $("marital_status").value === "Married" ? show("spouseLabel") : hide("spouseLabel");
}

function togglePermFields() {
  $("same_as_present").checked ? hide("permFields") : show("permFields");
}

function toggleResultField(selectId, labelId) {
  const v = $(selectId).value;
  (v === "4" || v === "5") ? show(labelId) : hide(labelId);
}

function toggleQuotaDetails() {
  $("quota").value !== "8" ? show("quotaDetailsLabel") : hide("quotaDetailsLabel");
}

// ============================================================
// Fill Form — sends data to content script
// ============================================================

async function fillForm() {
  // Gather all settings
  const data = {};
  FIELDS_TO_SAVE.forEach(id => {
    const el = $(id);
    if (!el) return;
    data[id] = el.type === "checkbox" ? el.checked : el.value;
  });

  // Get active tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) {
    setStatus("❌ No active tab found", "error");
    return;
  }

  // Check URL
  if (!tab.url?.includes("apply.teletalk.com.bd")) {
    setStatus("❌ Open a Teletalk form page first", "error");
    return;
  }

  setStatus("⏳ Filling form...", "info");

  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      func: fillTeletalkForm,
      args: [data],
    });

    const result = results?.[0]?.result;
    if (result?.success) {
      setStatus(`✅ Done! ${result.steps} fields filled. Review & solve CAPTCHA.`, "success");
    } else {
      setStatus(`⚠️ ${result?.error || "Unknown error"}`, "error");
    }
  } catch (err) {
    setStatus(`❌ ${err.message}`, "error");
  }
}

// ============================================================
// Fill function — injected into page's MAIN world
// This runs on the Teletalk form page with access to jQuery
// ============================================================

function fillTeletalkForm(userData) {
  const $ = window.jQuery;
  if (!$) return { success: false, error: "jQuery not found on page" };

  function setInput(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    const setter =
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set ||
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    if (setter) setter.call(el, value); else el.value = value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    $(el).trigger("change");
  }

  function setSelect(id, value) {
    const $el = $("#" + id);
    if (!$el.length) return false;
    $el.val(value).trigger("change");
    return $el.val() === value;
  }

  function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

  const d = userData;

  const steps = [
    // === Basic Info ===
    { fn: () => setInput("name", d.name) },
    { fn: () => setInput("name_bn", d.name_bn) },
    { fn: () => setInput("father", d.father) },
    { fn: () => setInput("father_bn", d.father_bn) },
    { fn: () => setInput("mother", d.mother) },
    { fn: () => setInput("mother_bn", d.mother_bn) },
    { fn: () => setInput("dob", d.dob) },
    { fn: () => setSelect("religion", d.religion) },
    { fn: () => setSelect("gender", d.gender) },
    { fn: () => setSelect("marital_status", d.marital_status), delay: 300 },
    { fn: () => { if (d.marital_status === "Married") setInput("spouse_name", d.spouse_name); } },
    { fn: () => setInput("mobile", d.mobile) },
    { fn: () => setInput("confirm_mobile", d.mobile) },
    { fn: () => setInput("email", d.email) },
    { fn: () => setSelect("quota", d.quota), delay: 200 },
    { fn: () => { if (d.quota !== "8") setInput("quota_details", d.quota_details); } },
    { fn: () => setSelect("dep_status", d.dep_status) },

    // === Present Address ===
    { fn: () => setInput("present_careof", d.present_careof) },
    { fn: () => setInput("present_village", d.present_village) },
    { fn: () => {
        const el = document.getElementById("present_district");
        if (el) { el.value = d.present_district; el.onchange(); }
      }, delay: 1500
    },
    { fn: () => setSelect("present_upazila", d.present_upazila) },
    { fn: () => setInput("present_post", d.present_post) },
    { fn: () => setInput("present_postcode", d.present_postcode) },

    // === Permanent Address ===
    { fn: () => {
        if (d.same_as_present) {
          const cb = document.getElementById("same_as_present");
          if (cb && !cb.checked) cb.click();
        } else {
          setInput("permanent_careof", d.permanent_careof);
          setInput("permanent_village", d.permanent_village);
        }
      }, delay: d.same_as_present ? 500 : 0
    },
    ...(d.same_as_present ? [] : [
      { fn: () => {
          const el = document.getElementById("permanent_district");
          if (el) { el.value = d.permanent_district; el.onchange(); }
        }, delay: 1500
      },
      { fn: () => setSelect("permanent_upazila", d.permanent_upazila) },
      { fn: () => setInput("permanent_post", d.permanent_post) },
      { fn: () => setInput("permanent_postcode", d.permanent_postcode) },
    ]),

    // === SSC ===
    { fn: () => {
        const el = document.getElementById("ssc_exam");
        if (el) { el.value = d.ssc_exam; el.onchange(); }
      }, delay: 1000
    },
    { fn: () => setSelect("ssc_group", d.ssc_group) },
    { fn: () => setSelect("ssc_board", d.ssc_board) },
    { fn: () => {
        const el = document.getElementById("ssc_result_type");
        if (el) { el.value = d.ssc_result_type; el.onchange(); }
      }, delay: 300
    },
    { fn: () => { if (d.ssc_result_type === "4" || d.ssc_result_type === "5") setInput("ssc_result", d.ssc_result); } },
    { fn: () => setInput("ssc_roll", d.ssc_roll) },
    { fn: () => setSelect("ssc_year", d.ssc_year) },

    // === HSC ===
    { fn: () => {
        const el = document.getElementById("hsc_exam");
        if (el) { el.value = d.hsc_exam; el.onchange(); }
      }, delay: 1000
    },
    { fn: () => setSelect("hsc_group", d.hsc_group) },
    { fn: () => setSelect("hsc_board", d.hsc_board) },
    { fn: () => {
        const el = document.getElementById("hsc_result_type");
        if (el) { el.value = d.hsc_result_type; el.onchange(); }
      }, delay: 300
    },
    { fn: () => { if (d.hsc_result_type === "4" || d.hsc_result_type === "5") setInput("hsc_result", d.hsc_result); } },
    { fn: () => setInput("hsc_roll", d.hsc_roll) },
    { fn: () => setSelect("hsc_year", d.hsc_year) },

    // === Graduation ===
    { fn: () => {
        const el = document.getElementById("gra_exam");
        if (el) { el.value = d.gra_exam; el.onchange(); }
      }, delay: 1000
    },
    { fn: () => {
        const el = document.getElementById("gra_institute");
        if (el) { el.value = d.gra_institute; el.onchange(); }
      }, delay: 500
    },
    { fn: () => {
        const el = document.getElementById("gra_subject");
        if (el) { el.value = d.gra_subject; el.onchange(); }
      }, delay: 300
    },
    { fn: () => setSelect("gra_year", d.gra_year) },
    { fn: () => {
        const el = document.getElementById("gra_result_type");
        if (el) { el.value = d.gra_result_type; el.onchange(); }
      }, delay: 300
    },
    { fn: () => { if (d.gra_result_type === "4" || d.gra_result_type === "5") setInput("gra_result", d.gra_result); } },
    { fn: () => setSelect("gra_duration", d.gra_duration) },
  ];

  // Execute sequentially
  return (async () => {
    let completed = 0;
    for (const step of steps) {
      await step.fn();
      if (step.delay) await wait(step.delay);
      completed++;
    }
    return { success: true, steps: completed };
  })();
}

// ============================================================
// Event Listeners
// ============================================================

document.addEventListener("DOMContentLoaded", async () => {
  populateDistricts("present_district");
  populateDistricts("permanent_district");
  await loadSettings();

  // UI toggle listeners
  $("marital_status").addEventListener("change", toggleSpouseField);
  $("same_as_present").addEventListener("change", togglePermFields);
  $("quota").addEventListener("change", toggleQuotaDetails);
  $("ssc_result_type").addEventListener("change", () => toggleResultField("ssc_result_type", "sscResultLabel"));
  $("hsc_result_type").addEventListener("change", () => toggleResultField("hsc_result_type", "hscResultLabel"));
  $("gra_result_type").addEventListener("change", () => toggleResultField("gra_result_type", "graResultLabel"));

  // District → Upazila cascading
  $("present_district").addEventListener("change", function () {
    populateUpazilas(this.value, "present_upazila");
  });
  $("permanent_district").addEventListener("change", function () {
    populateUpazilas(this.value, "permanent_upazila");
  });

  // Buttons
  $("saveBtn").addEventListener("click", saveSettings);
  $("fillBtn").addEventListener("click", fillForm);
});
