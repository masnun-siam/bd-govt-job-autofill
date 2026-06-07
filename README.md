# Teletalk Job Form Auto-Filler

Bangladesh government job applications on Teletalk portals require filling the same personal, address, and education details every time. This project automates that.

## The Problem

The Teletalk recruitment platform (`*.teletalk.com.bd`) hosts job applications for government positions. Each form has 60+ fields across multiple sections:

- **Basic Info** — name (English + Bengali), parents' names, DOB, religion, gender, NID, marital status, mobile, email, quota
- **Addresses** — present and permanent (district → upazila cascading dropdowns)
- **Education** — SSC, HSC, Graduation, Masters (each with exam type, board/university, group/subject, result type, GPA)
- **Optional** — birth registration, passport, job experience

Every new job posting means filling this entire form again. Manual entry is slow, error-prone, and frustrating — especially the cascading dropdowns that require waiting for AJAX loads.

## The Solution

Two tools that auto-fill every field from saved personal data:

| Tool | Best for |
|------|----------|
| **Chrome Extension** | Persistent settings UI — save once, fill forever |
| **Console Script** | Quick one-off use, no install needed |

Both tools:
- Fill all fields including cascading dropdowns (district → upazila, exam type → group/subject)
- Handle jQuery change events so the form's built-in validation recognizes values
- Skip CAPTCHA (must be solved manually)
- Work on any Teletalk subdomain (`apply.teletalk.com.bd`, `kb.teletalk.com.bd`, etc.)

## Technologies

- **Vanilla JavaScript** — no build step, no dependencies
- **jQuery** — the form page already loads jQuery; scripts use it to trigger native change events
- **Chrome Extensions API (Manifest V3)** — `chrome.storage.sync` for settings persistence, `chrome.scripting.executeScript` with `world: "MAIN"` to inject fill logic into page context
- **HTML/CSS** — settings page with collapsible sections, responsive layout
- **Python** — used during development to extract district/upazila/subject codes from form HTML

## Project Structure

```
job-apply/
├── README.md              ← you are here
├── autofill.js            ← console script (paste in browser DevTools)
├── extension/
│   ├── manifest.json      ← Chrome extension config
│   ├── popup.html         ← extension popup (Fill Form button only)
│   ├── popup.css
│   ├── popup.js           ← fill logic + storage read
│   ├── options.html       ← full settings page (all fields)
│   ├── options.css
│   ├── options.js         ← load/save + UI toggles + district/upazila data
│   ├── icons/             ← 16/48/128px extension icons
│   └── README.md
├── docs/
│   └── superpowers/
│       └── plans/
│           └── 2026-06-07-teletalk-form-filler.md
└── source.html            ← reference form HTML (for code extraction)
```

## Usage — Chrome Extension (Recommended)

### Install

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top right toggle)
3. Click **Load unpacked**
4. Select the `extension/` folder from this project

### First-Time Setup

1. Click the extension icon in your toolbar
2. Click **⚙️ Open Settings**
3. Fill in your personal details across all sections:
   - **Basic Info** — name, parents, DOB, religion, gender, NID, mobile, email, etc.
   - **Present Address** — select district → upazila auto-populates
   - **Permanent Address** — or check "Same as present"
   - **SSC / HSC** — exam type, roll, board, group, result, year
   - **Graduation** — exam type, university (select from 242 options), subject (96 options)
   - **Masters** (optional) — same structure as graduation
4. Click **💾 Save Settings**

### Fill a Form

1. Open the job application page (e.g. `https://kb.teletalk.com.bd/application.php`)
2. Click the extension icon
3. Click **🚀 Fill Form**
4. Wait ~5 seconds for all fields to populate
5. Solve the CAPTCHA manually
6. Check the declaration checkbox
7. Submit

Your settings persist across browser sessions via `chrome.storage.sync`.

## Usage — Console Script

### Quick Start

1. Open the job form page in Chrome
2. Open DevTools: `F12` → **Console** tab
3. Copy the entire contents of `autofill.js`
4. Paste into the console and press Enter
5. Edit the `USER_DATA` object at the top with your details
6. Run: `fillForm()`
7. Solve CAPTCHA manually → Submit

### Bookmarklet (Optional)

Minify `autofill.js` and create a bookmark with:

```javascript
javascript:void(fetch('https://raw.githubusercontent.com/YOU/job-apply/master/autofill.js').then(r=>r.text()).then(eval))
```

Or save the minified code directly in the bookmark.

## Field Value Reference

### Religion

| Code | Religion |
|------|----------|
| 1 | Islam |
| 2 | Hinduism |
| 3 | Buddhism |
| 4 | Christianity |
| 5 | Other |

### Marital Status

| Value | Notes |
|-------|-------|
| Single | — |
| Married | Spouse name required |
| Other | — |

### Quota

| Code | Quota |
|------|-------|
| 1 | Freedom Fighter |
| 2 | Martyred Freedom Fighter |
| 3 | War Heroine |
| 4 | Physically Challenged |
| 6 | Ethnic Minority |
| 7 | Third Gender |
| 8 | Not Applicable |

### Departmental Status

| Code | Status |
|------|--------|
| 1 | Government |
| 2 | Semi-Government |
| 3 | Autonomous |
| 4 | Departmental Candidate |
| 5 | Not Applicable |

### Exam Types

**SSC / Equivalent:**

| Code | Exam |
|------|------|
| 1 | S.S.C |
| 2 | Dakhil |
| 3 | SSC Vocational |
| 4 | O Level |
| 5 | SSC Equivalent |
| 6 | Dakhil Vocational |

**HSC / Equivalent:**

| Code | Exam |
|------|------|
| 1 | H.S.C |
| 2 | Alim |
| 3 | Business Management |
| 4 | Diploma in Engineering |
| 5 | A Level |
| 6 | H.S.C Equivalent |
| 7 | Diploma in Medical Technology |
| 8 | H.S.C Vocational |
| 9 | H.S.C (BM) |
| 10 | Diploma in Pharmacy |

**Graduation:**

| Code | Exam |
|------|------|
| 1 | BSc Engineering |
| 2 | BSc Agriculture |
| 3 | MBBS / BDS |
| 4 | Honors |
| 5 | Pass Course |
| 6 | Fazil |
| 7 | BBA |
| 8 | Graduation Equivalent |

**Masters:**

| Code | Exam |
|------|------|
| 1 | M.A |
| 2 | M.S.S |
| 3 | M.Sc |
| 4 | M.Com |
| 5 | M.B.A |
| 6 | L.L.M |
| 8 | Kamil |
| 10 | Masters Equivalent |

### Result Types

| Code | Result |
|------|--------|
| 1 | 1st Division / 1st Class |
| 2 | 2nd Division / 2nd Class |
| 3 | 3rd Division / 3rd Class |
| 4 | GPA / CGPA (out of 4) |
| 5 | GPA / CGPA (out of 5) |
| 6 | Passed |

### Boards (SSC & HSC)

| Code | Board |
|------|-------|
| 10 | DIBS (Dhaka) — HSC only |
| 11 | Barishal |
| 12 | Chattogram |
| 13 | Cumilla |
| 14 | Dhaka |
| 15 | Dinajpur |
| 16 | Jashore |
| 17 | Madrasah |
| 18 | Mymensingh |
| 19 | Rajshahi |
| 20 | Sylhet |
| 21 | Open University |
| 22 | Edexcel International |
| 23 | Cambridge International |
| 26 | BTEB |
| 99 | Other |

### Districts & Upazilas

The extension includes all 64 Bangladesh districts and 569 upazilas with correct Teletalk codes. To find codes for other regions, search the form page source for `districtList` and `upazilaThanaList` JavaScript arrays.

**Example entries:**

| District | Code | Upazila | Thana Code |
|----------|------|---------|------------|
| Dhaka | 40 | Dhaka Sadar | 299 |
| Chattogram | 60 | Kotwali | 501 |
| Faridpur | 45 | Faridpur Sadar | 381 |
| Sylhet | 51 | Kotwali | 419 |

### Universities & Subjects

The extension includes 242 universities and 189 subjects/degrees for Graduation and Masters sections. These are `<select>` dropdowns in the settings page — just pick from the list.

**Common codes:**

| Code | University |
|------|------------|
| 168 | University of Dhaka |
| 240 | National University |
| 101 | University of Chittagong |
| 181 | Jahangirnagar University |

| Code | Subject |
|------|---------|
| 114 | Computer Science |
| 139 | Mathematics |
| 129 | Physics |
| 118 | Chemistry |

## How It Works

### Cascading Dropdowns

The Teletalk form uses jQuery event handlers for cascading fields:
- **District → Upazila**: selecting a district fires `onChangeDistrict()` which loads upazilas via AJAX
- **Exam Type → Group/Subject**: selecting exam type fires `onChangeExamTypeSSC()` etc. which populates group/subject options

The auto-filler handles this by:
1. Setting the parent dropdown value
2. Triggering `.onchange()` to fire the form's native handler
3. Waiting for AJAX/DOM updates (1500ms for district, 1000ms for exam type)
4. Setting the child dropdown value

### Native Value Setting

The form uses Bootstrap/jQuery validation. Simply setting `.value` doesn't trigger validation. The scripts use `HTMLInputElement.prototype` setter + dispatch `input` and `change` events + jQuery `.trigger("change")` to ensure the form recognizes values.

### Error Handling

Each fill step is wrapped in try-catch. If one field fails (hidden, disabled, or missing), the rest continue. Failed steps log a warning to the console.

## Limitations

- **CAPTCHA** — cannot be auto-filled, must solve manually
- **Server-side validation** — form may reject values not matching the current job posting's requirements
- **Dynamic forms** — if Teletalk changes field IDs or adds new sections, the scripts need updating
- **Employer info** — left blank for user to select manually

## License

Personal use. Not affiliated with Teletalk or the Government of Bangladesh.
