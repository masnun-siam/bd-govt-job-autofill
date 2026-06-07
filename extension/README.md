# Teletalk Form Filler — Chrome Extension

Chrome extension that auto-fills Bangladeshi government job application forms on Teletalk portals.

## Install

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select this `extension/` folder

## Usage

1. Click the extension icon
2. Click **⚙️ Open Settings**
3. Fill in your details across all sections
4. Click **💾 Save Settings**
5. Open a Teletalk job form (e.g. `kb.teletalk.com.bd/application.php`)
6. Click extension icon → **🚀 Fill Form**
7. Solve CAPTCHA → Submit

## Settings Sections

| Section | Fields |
|---------|--------|
| **Basic Info** | Name (EN+BN), parents, DOB, religion, gender, NID, birth reg, passport, marital status, mobile, email, quota |
| **Present Address** | Care of, village, district (64 options), upazila (auto-populates), post, postcode |
| **Permanent Address** | Same-as-present checkbox or manual entry |
| **SSC** | Exam type, roll, board (16 options), group, result type, GPA, year |
| **HSC** | Same as SSC with 10 exam type options |
| **Graduation** | Exam type, university (242 options), subject (96 options), year, result, duration |
| **Masters** | Same as graduation with 189 subject options |

## How It Works

- Uses `chrome.scripting.executeScript` with `world: "MAIN"` to inject fill logic into page context
- Accesses jQuery and form's native event handlers directly
- Settings stored in `chrome.storage.sync` (syncs across Chrome instances)
- Each fill step wrapped in try-catch — one failure doesn't stop the rest

## Permissions

- `storage` — persist settings
- `scripting` — inject fill script into form page
- `activeTab` — access current tab
- `*://*.teletalk.com.bd/*` — run on any Teletalk subdomain

## Troubleshooting

- **"Open a Teletalk form page first"** — you're not on a `*.teletalk.com.bd` page
- **Fields don't fill** — wait 2s and click Fill Form again (cascading dropdowns need time)
- **Wrong district codes** — the extension has all 64 districts with correct Teletalk codes
