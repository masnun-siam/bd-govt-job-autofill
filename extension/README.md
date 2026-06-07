# Teletalk Form Filler — Chrome Extension

Auto-fills Bangladeshi government job application forms on Teletalk portals.

## Install

1. Open `chrome://extensions/`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `extension/` folder

## Usage

1. Open a Teletalk job application form (e.g., `apply.teletalk.com.bd`)
2. Click the extension icon in the toolbar
3. Fill in your personal details (one-time setup)
4. Click **💾 Save** to store your info
5. Click **🚀 Fill Form** to auto-fill the page
6. Solve CAPTCHA manually → Submit

Your settings persist across browser sessions via `chrome.storage.sync`.

## Settings

All form fields are organized in collapsible sections:

- **Basic Info** — Name, parents, DOB, religion, gender, marital status, mobile, email, quota
- **Present Address** — Care of, village, district (select), upazila (auto-populates), post, postcode
- **Permanent Address** — Same-as checkbox or manual entry
- **SSC** — Exam type, roll, board, group, result type, GPA, year
- **HSC** — Same structure as SSC
- **Graduation** — Exam type, university, year, subject, result, duration

## District/Upazila Codes

The extension includes common districts and Dhaka upazilas. To add more upazilas, edit the `ALL_UPAZILAS` array in `popup.js`. Search the form page source for `upazilaThanaList` to find codes.

## University/Subject Codes

For Graduation, enter the numeric code from the form's `subjectDegreeListGRA` or `subjectDegreeListMAS` arrays. Search the form page source to find the correct codes.

## Notes

- **CAPTCHA** cannot be auto-filled — solve manually
- Cascading dropdowns (district→upazila, exam→group) handle delays automatically
- If some fields don't fill, wait 2 seconds and click Fill Form again
- The extension only activates on `apply.teletalk.com.bd` pages
