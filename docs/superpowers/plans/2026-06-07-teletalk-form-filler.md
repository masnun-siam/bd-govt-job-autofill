# Teletalk Job Form Auto-Filler Implementation Plan

> **For agentic workers:** Use subagent-driven-development or executing-plans to implement this task-by-task.

**Goal:** Build a single-file browser bookmarklet/userscript that auto-fills Bangladeshi government job application forms on Teletalk-powered sites.

**Architecture:** One JavaScript file (`autofill.js`) containing: (1) a JSON config of user data, (2) a sequenced fill function that sets values and fires jQuery events in the correct order to handle cascading dropdowns, and (3) a `fillForm()` entry point callable from console or bookmarklet. No external dependencies — uses the page's own jQuery.

**Tech Stack:** Vanilla JS + page's jQuery 3.6. Bootstrap 4 form structure. No build tools.

---

## Form Field Map

| Section | Fields | Notes |
|---------|--------|-------|
| **Basic Info** | `name`, `name_bn`, `father`, `father_bn`, `mother`, `mother_bn`, `dob`, `nationality`, `religion`, `gender`, `marital_status`→`spouse_name`, `mobile`, `confirm_mobile`, `email`, `quota`→`quota_details`, `dep_status` | `name` auto-UPPERCASED via CSS. `marital_status`="Married" shows spouse name via `onChangeId(this,'maritalElm')` |
| **Present Address** | `present_careof`, `present_village`, `present_district`, `present_upazila`, `present_post`, `present_postcode` | `present_upazila` loads after district onChange |
| **Permanent Address** | `same_as_present` checkbox, `permanent_careof`, `permanent_village`, `permanent_district`, `permanent_upazila`, `permanent_post`, `permanent_postcode` | Checkbox copies present→permanent via JS |
| **SSC** | `ssc_exam`, `ssc_roll`, `ssc_group`, `ssc_board`, `ssc_result_type`→`ssc_result`, `ssc_year` | `ssc_group` options load after `ssc_exam` onChange |
| **HSC** | `hsc_exam`, `hsc_roll`, `hsc_group`, `hsc_board`, `hsc_result_type`→`hsc_result`, `hsc_year` | `hsc_group` options load after `hsc_exam` onChange |
| **Graduation** | `gra_exam`, `gra_institute`, `gra_year`, `gra_subject`, `gra_result_type`→`gra_result`, `gra_duration` | `gra_subject` loads after `gra_exam`+`gra_institute` onChange |

---

## File Structure

```
job-apply/
├── autofill.js          # Main file
├── README.md            # Usage instructions
└── docs/superpowers/plans/
    └── 2026-06-07-teletalk-form-filler.md
```

---

### Task 1: Create config object with all user data fields

**Files:**
- Create: `autofill.js`

- [ ] **Step 1: Create the file with config object**

```javascript
// ============================================================
// Teletalk Job Form Auto-Filler
// Usage: Paste this script in browser console on the form page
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
  permanent_careof: "",        // Leave empty if same_as_present = true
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
  gra_institute: "168",        // 168=Dhaka University (see 200+ options in form)
  gra_year: "2022",
  gra_subject: "114",          // 114=Computer Science (see subjectDegreeListGRA)
  gra_result_type: "4",        // 1=1st Class, 2=2nd Class, 4=CGPA(out of 4), 5=CGPA(out of 5), 6=Passed
  gra_result: "3.75",
  gra_duration: "04",          // 03=3yr, 04=4yr, 05=5yr
};

console.log("✅ USER_DATA config loaded. Review and edit values, then run: fillForm()");
```

- [ ] **Step 2: Commit**

```bash
git init
git add autofill.js
git commit -m "feat: create USER_DATA config object for form auto-fill"
```

---

### Task 2: Build utility functions

**Files:**
- Modify: `autofill.js`

- [ ] **Step 1: Add utility functions after the config**

```javascript
// ============================================================
// Utility Functions
// ============================================================

const $ = window.jQuery;
if (!$) throw new Error("jQuery not found. Make sure you're on the Teletalk form page.");

/** Set an input/textarea value and fire relevant events */
function setInput(id, value) {
  const el = document.getElementById(id);
  if (!el) { console.warn(`⚠️  #${id} not found, skipping`); return; }
  const nativeSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set
    || Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  if (nativeSetter) nativeSetter.call(el, value); else el.value = value;
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
  $(el).trigger("change");
}

/** Set a <select> value and fire change event */
function setSelect(id, value) {
  const $el = $("#" + id);
  if (!$el.length) { console.warn(`⚠️  #${id} not found, skipping`); return false; }
  $el.val(value).trigger("change");
  if ($el.val() !== value) {
    console.warn(`⚠️  #${id} value "${value}" not matched (options may not have loaded yet)`);
    return false;
  }
  return true;
}

/** Wait ms milliseconds */
function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

/** Run steps sequentially */
async function runSteps(steps) {
  for (const step of steps) {
    await step.fn();
    if (step.delay) await wait(step.delay);
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add autofill.js
git commit -m "feat: add utility functions for DOM manipulation and sequencing"
```

---

### Task 3: Build the Basic Info fill sequence

**Files:**
- Modify: `autofill.js`

- [ ] **Step 1: Add basic info fill function**

```javascript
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
    { fn: () => setSelect("religion", d.religion) },
    { fn: () => setSelect("gender", d.gender) },
    // Set marital status → onChangeId toggles spouse name field visibility
    { fn: () => setSelect("marital_status", d.marital_status), delay: 300 },
    { fn: () => {
        if (d.marital_status === "Married") setInput("spouse_name", d.spouse_name);
      }
    },
    { fn: () => setInput("mobile", d.mobile) },
    { fn: () => setInput("confirm_mobile", d.mobile) },
    { fn: () => setInput("email", d.email) },
    { fn: () => setSelect("quota", d.quota), delay: 200 },
    { fn: () => {
        if (d.quota !== "8") setInput("quota_details", d.quota_details);
      }
    },
    { fn: () => setSelect("dep_status", d.dep_status) },
  ];
}
```

- [ ] **Step 2: Commit**

```bash
git add autofill.js
git commit -m "feat: add Basic Info fill sequence with marital status toggle"
```

---

### Task 4: Build the Address fill sequences

**Files:**
- Modify: `autofill.js`

- [ ] **Step 1: Add address fill functions**

```javascript
function fillPresentAddress(d) {
  return [
    { fn: () => setInput("present_careof", d.present_careof) },
    { fn: () => setInput("present_village", d.present_village) },
    // Set district → fire onchange to load upazila options via AJAX
    { fn: () => {
        document.getElementById("present_district").value = d.present_district;
        document.getElementById("present_district").onchange();
      }, delay: 1500
    },
    { fn: () => setSelect("present_upazila", d.present_upazila) },
    { fn: () => setInput("present_post", d.present_post) },
    { fn: () => setInput("present_postcode", d.present_postcode) },
  ];
}

function fillPermanentAddress(d) {
  if (d.same_as_present) {
    return [{
      fn: () => {
        const cb = document.getElementById("same_as_present");
        if (cb && !cb.checked) cb.click();
      }, delay: 500,
    }];
  }
  return [
    { fn: () => setInput("permanent_careof", d.permanent_careof) },
    { fn: () => setInput("permanent_village", d.permanent_village) },
    { fn: () => {
        document.getElementById("permanent_district").value = d.permanent_district;
        document.getElementById("permanent_district").onchange();
      }, delay: 1500
    },
    { fn: () => setSelect("permanent_upazila", d.permanent_upazila) },
    { fn: () => setInput("permanent_post", d.permanent_post) },
    { fn: () => setInput("permanent_postcode", d.permanent_postcode) },
  ];
}
```

- [ ] **Step 2: Commit**

```bash
git add autofill.js
git commit -m "feat: add address fill with cascading district→upazila"
```

---

### Task 5: Build the SSC/HSC/Graduation fill sequences

**Files:**
- Modify: `autofill.js`

- [ ] **Step 1: Add education fill functions**

```javascript
function fillSSC(d) {
  return [
    { fn: () => {
        document.getElementById("ssc_exam").value = d.ssc_exam;
        document.getElementById("ssc_exam").onchange();
      }, delay: 1000
    },
    { fn: () => setSelect("ssc_group", d.ssc_group) },
    { fn: () => setSelect("ssc_board", d.ssc_board) },
    { fn: () => {
        document.getElementById("ssc_result_type").value = d.ssc_result_type;
        document.getElementById("ssc_result_type").onchange();
      }, delay: 300
    },
    { fn: () => {
        if (d.ssc_result_type === "4" || d.ssc_result_type === "5") {
          setInput("ssc_result", d.ssc_result);
        }
      }
    },
    { fn: () => setInput("ssc_roll", d.ssc_roll) },
    { fn: () => setSelect("ssc_year", d.ssc_year) },
  ];
}

function fillHSC(d) {
  return [
    { fn: () => {
        document.getElementById("hsc_exam").value = d.hsc_exam;
        document.getElementById("hsc_exam").onchange();
      }, delay: 1000
    },
    { fn: () => setSelect("hsc_group", d.hsc_group) },
    { fn: () => setSelect("hsc_board", d.hsc_board) },
    { fn: () => {
        document.getElementById("hsc_result_type").value = d.hsc_result_type;
        document.getElementById("hsc_result_type").onchange();
      }, delay: 300
    },
    { fn: () => {
        if (d.hsc_result_type === "4" || d.hsc_result_type === "5") {
          setInput("hsc_result", d.hsc_result);
        }
      }
    },
    { fn: () => setInput("hsc_roll", d.hsc_roll) },
    { fn: () => setSelect("hsc_year", d.hsc_year) },
  ];
}

function fillGraduation(d) {
  return [
    { fn: () => {
        document.getElementById("gra_exam").value = d.gra_exam;
        document.getElementById("gra_exam").onchange();
      }, delay: 1000
    },
    { fn: () => {
        document.getElementById("gra_institute").value = d.gra_institute;
        document.getElementById("gra_institute").onchange();
      }, delay: 500
    },
    { fn: () => {
        document.getElementById("gra_subject").value = d.gra_subject;
        document.getElementById("gra_subject").onchange();
      }, delay: 300
    },
    { fn: () => setSelect("gra_year", d.gra_year) },
    { fn: () => {
        document.getElementById("gra_result_type").value = d.gra_result_type;
        document.getElementById("gra_result_type").onchange();
      }, delay: 300
    },
    { fn: () => {
        if (d.gra_result_type === "4" || d.gra_result_type === "5") {
          setInput("gra_result", d.gra_result);
        }
      }
    },
    { fn: () => setSelect("gra_duration", d.gra_duration) },
  ];
}
```

- [ ] **Step 2: Commit**

```bash
git add autofill.js
git commit -m "feat: add SSC/HSC/Graduation fill with cascading exam→group→subject"
```

---

### Task 6: Build the main `fillForm()` orchestrator

**Files:**
- Modify: `autofill.js`

- [ ] **Step 1: Add orchestrator and exports**

```javascript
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
  ];

  let completed = 0;
  for (const step of allSteps) {
    await step.fn();
    if (step.delay) await wait(step.delay);
    completed++;
    if (completed % 5 === 0) {
      console.log(`  ⏳ ${completed}/${allSteps.length} fields filled...`);
    }
  }

  console.log(`✅ Form fill complete! ${completed} steps executed.`);
  console.log("📝 Please review all fields manually.");
  console.log("🔒 CAPTCHA must be entered manually.");
  console.log('☑️  Check "I declare..." and click Submit when ready.');
}

// Expose globally
window.fillForm = fillForm;
window.USER_DATA = USER_DATA;

console.log("=".repeat(50));
console.log("📋 Teletalk Form Auto-Filler loaded!");
console.log("📝 Edit USER_DATA object to set your values.");
console.log('▶️  Run fillForm() to auto-fill the form.');
console.log("=".repeat(50));
```

- [ ] **Step 2: Commit**

```bash
git add autofill.js
git commit -m "feat: add main orchestrator fillForm()"
```

---

### Task 7: Create README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write README**

```markdown
# Teletalk Job Form Auto-Filler

Auto-fills Bangladeshi government job application forms powered by Teletalk.

## Quick Start

1. Open the job application form in your browser
2. Open DevTools Console (F12 → Console)
3. Copy entire contents of `autofill.js` and paste into console
4. Edit `USER_DATA` object with your personal info
5. Run: `fillForm()`
6. **Manually** solve the CAPTCHA
7. Check declaration checkbox → Submit

## Field Value Reference

| Field | Values |
|-------|--------|
| `religion` | 1=Islam, 2=Hinduism, 3=Buddhism, 4=Christianity, 5=Other |
| `marital_status` | Single, Married, Other (spouse_name required if Married) |
| `quota` | 1=Freedom Fighter, 2=Martyred FF, 3=War Heroine, 4=Physically Challenged, 6=Ethnic Minority, 7=Third Gender, 8=Not Applicable |
| `dep_status` | 1=Govt, 2=Semi Govt, 3=Autonomous, 4=Departmental, 5=Not Applicable |
| `ssc/hsc_exam` | 1=SSC/HSC, 2=Dakhil/Alim, ... (see form select options) |
| `gra_exam` | 1=BSc Eng, 2=BSc Agri, 3=MBBS/BDS, 4=Honors, 5=Pass, 6=Fazil, 7=BBA, 8=Eq |
| `result_type` | 1=1st Div/Class, 2=2nd Div/Class, 3=3rd Div, 4=GPA/CGPA(4), 5=GPA/CGPA(5), 6=Passed |

### Finding District/Upazila Codes

Search page source for `districtList` and `upazilaThanaList` JavaScript arrays.

## Important Notes

- **CAPTCHA**: Cannot auto-fill. Solve manually.
- **Always review** filled fields before submitting.
- Cascading dropdowns need time to load — script handles this with delays.
- If some dropdowns show "Select", wait and run `fillForm()` again.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add README with usage instructions"
```

---

### Task 8: Test end-to-end

- [ ] **Step 1: Open form page, paste script, run fillForm()**

Verify:
- All basic info fields filled
- Marital status="Married" shows spouse name field
- District onChange fires → upazila loads
- SSC/HSC exam onChange → group options populate
- Result type onChange → GPA field shows/hides
- "Same as Present Address" checkbox works
- No JS errors
- CAPTCHA and agree checkbox left for manual

- [ ] **Step 2: Fix issues, commit**

---

## Acceptance Criteria

- [ ] Single JS file, zero external dependencies
- [ ] All form fields mapped in USER_DATA
- [ ] Cascading dropdowns work (district→upazila, exam→group, exam→subject)
- [ ] Marital status="Married" triggers spouse name field
- [ ] jQuery change events fired correctly
- [ ] "Same as Present Address" checkbox works
- [ ] CAPTCHA left for manual entry
- [ ] Console shows progress
- [ ] No errors on form page

## Rollback

Delete `autofill.js` and `README.md`.
