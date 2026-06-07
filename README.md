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
| `ssc/hsc_exam` | 1=SSC/HSC, 2=Dakhil/Alim, 3=SSC Voc/Business Mgmt, 4=O Level/Diploma Eng, 5=SSC Eq/A Level, 6=Dakhil Voc |
| `gra_exam` | 1=BSc Eng, 2=BSc Agri, 3=MBBS/BDS, 4=Honors, 5=Pass, 6=Fazil, 7=BBA, 8=Eq |
| `result_type` | 1=1st Div/Class, 2=2nd Div/Class, 3=3rd Div, 4=GPA/CGPA(4), 5=GPA/CGPA(5), 6=Passed |
| `ssc_board` | 11=Barishal, 12=Chattogram, 13=Cumilla, 14=Dhaka, 15=Dinajpur, 16=Jashore, 17=Madrasah, 18=Mymensingh, 19=Rajshahi, 20=Sylhet |

### Finding District/Upazila Codes

Search the form page source for `districtList` and `upazilaThanaList` JavaScript arrays. Each entry has `dist_code` and `thana_code` values.

### Finding University/Subject Codes

Search the form page source for `subjectDegreeListGRA` and `subjectDegreeListMAS` arrays.

## Important Notes

- **CAPTCHA**: Cannot auto-fill. Solve manually.
- **Always review** filled fields before submitting.
- Cascading dropdowns (district→upazila, exam→group) need time to load — script handles this with delays.
- If some dropdowns show "Select" after running, wait 2 seconds and run `fillForm()` again.
