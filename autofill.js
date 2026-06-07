// ============================================================
// Teletalk Job Form Auto-Filler
// Usage: Paste this script in browser console on the form page,
//        or save as bookmarklet (see README)
// ============================================================

// ============================================================
// USER DATA CONFIG — Edit these values to match your info
// ============================================================

const USER_DATA = {
  // --- Basic Info ---
  name: "MD SARWAR JAHAN",
  name_bn: "মোঃ সারোয়ার জাহান",
  father: "MD KAMALUZZAMAN",
  father_bn: "মোঃ কামালুজ্জামান",
  mother: "FATIMA BEGUM",
  mother_bn: "ফাতেমা বেগম",
  dob: "1998-03-15",           // YYYY-MM-DD

  religion: "1",               // 1=Islam, 2=Hinduism, 3=Buddhism, 4=Christianity, 5=Other
  gender: "Male",              // Male, Female, Third Gender

  nid: "1",                    // 1=Yes, 0=No
  nid_no: "1234567890123",      // Required if Yes
  breg: "0",                   // 1=Yes, 0=No
  breg_no: "",                 // Required if Yes
  passport: "0",               // 1=Yes, 0=No
  passport_no: "",             // Required if Yes

  marital_status: "Single",    // Single, Married, Other
  spouse_name: "",              // Required if Married

  mobile: "01700000000",
  email: "example@email.com",

  quota: "8",                  // 1=Freedom Fighter, 2=Martyred FF, 3=War Heroine,
                               // 4=Physically Challenged, 6=Ethnic Minority,
                               // 7=Third Gender, 8=Not Applicable
  quota_details: "",

  dep_status: "5",             // 1=Govt, 2=Semi Govt, 3=Autonomous,
                               // 4=Departmental Candidate, 5=Not Applicable

  // --- Present Address ---
  present_careof: "MD KAMALUZZAMAN",
  present_village: "123, MIRPUR-10, ROAD-5, HOUSE-12",
  present_district: "40",      // 40=Dhaka (see districtList in form JS)
  present_upazila: "327",      // 327=Mirpur Model (thana_code from form JS)
  present_post: "MIRPUR",
  present_postcode: "1216",

  // --- Permanent Address ---
  same_as_present: true,       // true = check "Same as Present Address" box
  permanent_careof: "",
  permanent_village: "",
  permanent_district: "",
  permanent_upazila: "",
  permanent_post: "",
  permanent_postcode: "",

  // --- SSC/Equivalent ---
  ssc_exam: "1",               // 1=SSC, 2=Dakhil, 3=SSC Voc, 4=O Level, 5=SSC Eq, 6=Dakhil Voc
  ssc_roll: "123456",
  ssc_board: "14",             // 14=Dhaka
  ssc_group: "1",              // 1=Science, 2=Humanities, 3=Business Studies, 4=General, 99=Other
  ssc_result_type: "5",        // 1=1st Div, 2=2nd Div, 3=3rd Div, 4=GPA(out of 4), 5=GPA(out of 5)
  ssc_result: "5.00",
  ssc_year: "2016",

  // --- HSC/Equivalent ---
  hsc_exam: "1",               // 1=HSC, 2=Alim, 3=Business Mgmt, 4=Diploma Eng, 5=A Level, etc.
  hsc_roll: "654321",
  hsc_board: "14",             // 14=Dhaka
  hsc_group: "1",              // Same codes as SSC group
  hsc_result_type: "5",
  hsc_result: "4.80",
  hsc_year: "2018",

  // --- Graduation ---
  gra_exam: "4",               // 1=BSc Eng, 2=BSc Agri, 3=MBBS/BDS, 4=Honors, 5=Pass, 6=Fazil, 7=BBA, 8=Eq
  gra_institute: "168",        // 168=Dhaka University
  gra_year: "2022",
  gra_subject: "114",          // 114=Computer Science (see subjectDegreeListGRA)
  gra_result_type: "4",        // 1=1st Class, 2=2nd Class, 4=CGPA(out of 4), 5=CGPA(out of 5), 6=Passed
  gra_result: "3.75",
  gra_duration: "04",          // 03=3yr, 04=4yr, 05=5yr

  // --- Masters/Equivalent (optional) ---
  mas_exam: "",                // 1=MA, 2=MSS, 3=MSc, 4=MCom, 5=MBA, 6=LLM, 8=Kamil, 10=Eq
  mas_institute: "",           // e.g. 240=National University
  mas_year: "",
  mas_subject: "",             // e.g. 139=Mathematics
  mas_result_type: "",         // 1=1st Class, 2=2nd, 3=3rd, 4=CGPA/4, 5=CGPA/5
  mas_result: "",
  mas_duration: "",            // 01=1yr, 02=2yr, 03=3yr, 1.5, 2.5, 03+
};

// ============================================================
// Utility Functions
// ============================================================

const $ = window.jQuery;
if (!$) throw new Error("jQuery not found. Make sure you're on the Teletalk form page.");

/** Set an input/textarea value and fire relevant events */
function setInput(id, value) {
  const el = document.getElementById(id);
  if (!el) {
    console.warn(`⚠️  #${id} not found, skipping`);
    return;
  }
  // Use native setter to bypass React/jQuery value trapping
  const nativeSetter =
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set ||
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  if (nativeSetter) nativeSetter.call(el, value);
  else el.value = value;
  // Fire DOM events so form validation picks up the value
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  // Also fire jQuery change for any jQuery-based listeners
  $(el).trigger("change");
}

/** Set a <select> value and fire change event */
function setSelect(id, value) {
  const $el = $("#" + id);
  if (!$el.length) {
    console.warn(`⚠️  #${id} not found, skipping`);
    return false;
  }
  $el.val(value).trigger("change");
  if ($el.val() !== value) {
    console.warn(
      `⚠️  #${id} value "${value}" not matched (options may not have loaded yet)`
    );
    return false;
  }
  return true;
}

/** Wait ms milliseconds */
function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// ============================================================
// Fill Sections
// ============================================================

function fillBasicInfo(d) {
  return [
    { fn: () => setInput("name", d.name) },
    { fn: () => setInput("name_bn", d.name_bn) },
    { fn: () => setInput("father", d.father) },
    { fn: () => setInput("father_bn", d.father_bn) },
    { fn: () => setInput("mother", d.mother) },
    { fn: () => setInput("mother_bn", d.mother_bn) },
    { fn: () => setInput("dob", d.dob) },
    // nationality already defaults to Bangladeshi
    { fn: () => setSelect("religion", d.religion) },
    { fn: () => setSelect("gender", d.gender) },
    // NID / Birth Reg / Passport
    { fn: () => setSelect("nid", d.nid), delay: 200 },
    { fn: () => { if (d.nid === "1") setInput("nid_no", d.nid_no); } },
    { fn: () => setSelect("breg", d.breg), delay: 200 },
    { fn: () => { if (d.breg === "1") setInput("breg_no", d.breg_no); } },
    { fn: () => setSelect("passport", d.passport), delay: 200 },
    { fn: () => { if (d.passport === "1") setInput("passport_no", d.passport_no); } },
    // Marital status → onChangeId toggles spouse name field visibility
    {
      fn: () => setSelect("marital_status", d.marital_status),
      delay: 300,
    },
    {
      fn: () => {
        if (d.marital_status === "Married") setInput("spouse_name", d.spouse_name);
      },
    },
    { fn: () => setInput("mobile", d.mobile) },
    { fn: () => setInput("confirm_mobile", d.mobile) },
    { fn: () => setInput("email", d.email) },
    {
      fn: () => setSelect("quota", d.quota),
      delay: 200,
    },
    {
      fn: () => {
        if (d.quota !== "8") setInput("quota_details", d.quota_details);
      },
    },
    { fn: () => setSelect("dep_status", d.dep_status) },
  ];
}

function fillPresentAddress(d) {
  return [
    { fn: () => setInput("present_careof", d.present_careof) },
    { fn: () => setInput("present_village", d.present_village) },
    // Set district → fire onchange to load upazila options via AJAX
    {
      fn: () => {
        document.getElementById("present_district").value = d.present_district;
        document.getElementById("present_district").onchange();
      },
      delay: 1500,
    },
    { fn: () => setSelect("present_upazila", d.present_upazila) },
    { fn: () => setInput("present_post", d.present_post) },
    { fn: () => setInput("present_postcode", d.present_postcode) },
  ];
}

function fillPermanentAddress(d) {
  if (d.same_as_present) {
    return [
      {
        fn: () => {
          const cb = document.getElementById("same_as_present");
          if (cb && !cb.checked) cb.click();
        },
        delay: 500,
      },
    ];
  }
  return [
    { fn: () => setInput("permanent_careof", d.permanent_careof) },
    { fn: () => setInput("permanent_village", d.permanent_village) },
    {
      fn: () => {
        document.getElementById("permanent_district").value =
          d.permanent_district;
        document.getElementById("permanent_district").onchange();
      },
      delay: 1500,
    },
    { fn: () => setSelect("permanent_upazila", d.permanent_upazila) },
    { fn: () => setInput("permanent_post", d.permanent_post) },
    { fn: () => setInput("permanent_postcode", d.permanent_postcode) },
  ];
}

function fillSSC(d) {
  return [
    // Set exam type first → triggers onChangeExamTypeSSC which loads group options
    {
      fn: () => {
        document.getElementById("ssc_exam").value = d.ssc_exam;
        document.getElementById("ssc_exam").onchange();
      },
      delay: 1000,
    },
    { fn: () => setSelect("ssc_group", d.ssc_group) },
    { fn: () => setSelect("ssc_board", d.ssc_board) },
    // Set result type → toggles GPA input visibility
    {
      fn: () => {
        document.getElementById("ssc_result_type").value = d.ssc_result_type;
        document.getElementById("ssc_result_type").onchange();
      },
      delay: 300,
    },
    {
      fn: () => {
        if (d.ssc_result_type === "4" || d.ssc_result_type === "5") {
          setInput("ssc_result", d.ssc_result);
        }
      },
    },
    { fn: () => setInput("ssc_roll", d.ssc_roll) },
    { fn: () => setSelect("ssc_year", d.ssc_year) },
  ];
}

function fillHSC(d) {
  return [
    {
      fn: () => {
        document.getElementById("hsc_exam").value = d.hsc_exam;
        document.getElementById("hsc_exam").onchange();
      },
      delay: 1000,
    },
    { fn: () => setSelect("hsc_group", d.hsc_group) },
    { fn: () => setSelect("hsc_board", d.hsc_board) },
    {
      fn: () => {
        document.getElementById("hsc_result_type").value = d.hsc_result_type;
        document.getElementById("hsc_result_type").onchange();
      },
      delay: 300,
    },
    {
      fn: () => {
        if (d.hsc_result_type === "4" || d.hsc_result_type === "5") {
          setInput("hsc_result", d.hsc_result);
        }
      },
    },
    { fn: () => setInput("hsc_roll", d.hsc_roll) },
    { fn: () => setSelect("hsc_year", d.hsc_year) },
  ];
}

function fillGraduation(d) {
  return [
    // Set exam type → may trigger subject list filtering
    {
      fn: () => {
        document.getElementById("gra_exam").value = d.gra_exam;
        document.getElementById("gra_exam").onchange();
      },
      delay: 1000,
    },
    // Set institute → triggers onChangeSubUni to update subjects
    {
      fn: () => {
        document.getElementById("gra_institute").value = d.gra_institute;
        document.getElementById("gra_institute").onchange();
      },
      delay: 500,
    },
    // Set subject → triggers onChangeSubUni
    {
      fn: () => {
        document.getElementById("gra_subject").value = d.gra_subject;
        document.getElementById("gra_subject").onchange();
      },
      delay: 300,
    },
    { fn: () => setSelect("gra_year", d.gra_year) },
    // Set result type → toggles GPA input visibility
    {
      fn: () => {
        document.getElementById("gra_result_type").value = d.gra_result_type;
        document.getElementById("gra_result_type").onchange();
      },
      delay: 300,
    },
    {
      fn: () => {
        if (d.gra_result_type === "4" || d.gra_result_type === "5") {
          setInput("gra_result", d.gra_result);
        }
      },
    },
    { fn: () => setSelect("gra_duration", d.gra_duration) },
  ];
}

function fillMasters(d) {
  return [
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
}

// ============================================================
// Main Orchestrator
// ============================================================

async function fillForm(data) {
  const d = data || USER_DATA;
  console.log("🚀 Starting form fill...");

  const allSteps = [
    ...fillBasicInfo(d),
    ...fillPresentAddress(d),
    ...fillPermanentAddress(d),
    ...fillSSC(d),
    ...fillHSC(d),
    ...fillGraduation(d),
    ...fillMasters(d),
  ];

  let completed = 0;
  for (const step of allSteps) {
    await step.fn();
    if (step.delay) await wait(step.delay);
    completed++;
    if (completed % 5 === 0) {
      console.log(`  ⏳ ${completed}/${allSteps.length} steps done...`);
    }
  }

  console.log(`✅ Form fill complete! ${completed} steps executed.`);
  console.log("📝 Please review all fields manually.");
  console.log("🔒 CAPTCHA must be entered manually.");
  console.log('☑️  Check "I declare..." and click Submit when ready.');
}

// ============================================================
// Expose globally for console usage
// ============================================================

window.fillForm = fillForm;
window.USER_DATA = USER_DATA;

console.log("=".repeat(50));
console.log("📋 Teletalk Form Auto-Filler loaded!");
console.log("📝 Edit USER_DATA object to set your values.");
console.log("▶️  Run fillForm() to auto-fill the form.");
console.log("=".repeat(50));
