// ============================================================
// Popup — Fill Form button + Open Settings link
// ============================================================

function setStatus(msg, type = "info") {
  const el = document.getElementById("status");
  el.textContent = msg;
  el.className = "status " + type;
  if (type === "success" || type === "error") {
    setTimeout(() => { el.textContent = ""; el.className = "status"; }, 3000);
  }
}

// ============================================================
// Fill Form — reads settings from storage, injects into page
// ============================================================

async function fillForm() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) {
    setStatus("❌ No active tab", "error");
    return;
  }

  if (!tab.url?.includes("teletalk.com.bd")) {
    setStatus("❌ Open a Teletalk form page first", "error");
    return;
  }

  // Read saved settings
  const data = await chrome.storage.sync.get("teletalkData");
  const userData = data.teletalkData;
  if (!userData || !userData.name) {
    setStatus("❌ No settings saved. Open Settings first.", "error");
    return;
  }

  setStatus("⏳ Filling form...", "info");

  try {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: "MAIN",
      func: fillTeletalkForm,
      args: [userData],
    });

    const result = results?.[0]?.result;
    if (result?.success) {
      setStatus(`✅ Done! ${result.steps} fields filled.`, "success");
    } else {
      setStatus(`⚠️ ${result?.error || "Unknown error"}`, "error");
    }
  } catch (err) {
    setStatus(`❌ ${err.message}`, "error");
  }
}

// ============================================================
// Fill function — runs in page's MAIN world (has jQuery access)
// ============================================================

function fillTeletalkForm(userData) {
  const $ = window.jQuery;
  if (!$) return { success: false, error: "jQuery not found on page" };

  function setInput(id, value) {
    if (!value) return;
    const el = document.getElementById(id);
    if (!el) return;
    try {
      const setter =
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set ||
        Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
      if (setter) setter.call(el, value); else el.value = value;
    } catch (e) {
      el.value = value;
    }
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
    // === NID / Birth Reg / Passport ===
    { fn: () => setSelect("nid", d.nid), delay: 200 },
    { fn: () => { if (d.nid === "1") setInput("nid_no", d.nid_no); } },
    { fn: () => setSelect("breg", d.breg), delay: 200 },
    { fn: () => { if (d.breg === "1") setInput("breg_no", d.breg_no); } },
    { fn: () => setSelect("passport", d.passport), delay: 200 },
    { fn: () => { if (d.passport === "1") setInput("passport_no", d.passport_no); } },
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

    // === Masters ===
    { fn: () => {
        const el = document.getElementById("mas_exam");
        if (el) { el.value = d.mas_exam || ""; el.onchange(); }
      }, delay: 1000
    },
    { fn: () => {
        const el = document.getElementById("mas_institute");
        if (el) { el.value = d.mas_institute || ""; el.onchange(); }
      }, delay: 500
    },
    { fn: () => {
        const el = document.getElementById("mas_subject");
        if (el) { el.value = d.mas_subject || ""; el.onchange(); }
      }, delay: 300
    },
    { fn: () => setSelect("mas_year", d.mas_year) },
    { fn: () => {
        const el = document.getElementById("mas_result_type");
        if (el) { el.value = d.mas_result_type || ""; el.onchange(); }
      }, delay: 300
    },
    { fn: () => { if (d.mas_result_type === "4" || d.mas_result_type === "5") setInput("mas_result", d.mas_result); } },
    { fn: () => setSelect("mas_duration", d.mas_duration) },
  ];

  return (async () => {
    let completed = 0;
    for (const step of steps) {
      try {
        await step.fn();
        if (step.delay) await wait(step.delay);
      } catch (e) {
        console.warn("⚠️ Step failed:", e.message);
      }
      completed++;
    }
    return { success: true, steps: completed };
  })();
}

// ============================================================
// Event listeners
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("fillBtn").addEventListener("click", fillForm);
  document.getElementById("settingsBtn").addEventListener("click", () => {
    chrome.runtime.openOptionsPage();
  });
});
