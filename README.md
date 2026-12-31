# EGI (എജിഐ) സ്റ്റാഫ് നോട്ട്ബുക്ക് — GitHub → Netlify ഓട്ടോ-അപ്‌ഡേറ്റ് ഗൈഡ്

ഈ പ്രോജക്റ്റ് **GitHub-ൽ നിന്ന് Netlify-യിലേക്ക് ഓട്ടോമാറ്റിക്കായി അപ്‌ഡേറ്റ് (Auto-Deploy)** ആകാൻ പൂർണ്ണമായി സജ്ജമാണ് (`netlify.toml`, `.nvmrc` എന്നിവ ഇതിനകം ചേർത്തിട്ടുണ്ട്).

## ഒറ്റത്തവണ ചെയ്യേണ്ട ക്രമീകരണം

1. **GitHub-ലേക്ക് പുഷ് ചെയ്യുക:**
   - AI Studio-യിലെ **GitHub** ബട്ടൺ ഉപയോഗിച്ച് ഈ പ്രോജക്റ്റ് ഒരു പുതിയ GitHub Repository-ലേക്ക് കണക്ട് ചെയ്ത് പുഷ് ചെയ്യുക.
   - സ്വകാര്യ (Personal) repo-കൾ ക്ലയന്റ്/ഓർഗനൈസേഷൻ repo-കളിൽ നിന്ന് മാറ്റിനിർത്തുക.

2. **Netlify-യുമായി കണക്ട് ചെയ്യുക:**
   - [Netlify](https://app.netlify.com) തുറന്ന് ലോഗിൻ ചെയ്യുക.
   - **Add new site** → **Import an existing project** → **Deploy with GitHub** തിരഞ്ഞെടുക്കുക.
   - നിങ്ങളുടെ Repository തിരഞ്ഞെടുക്കുക (`main` branch).
   - Netlify `netlify.toml` ഫയൽ താനേ തിരിച്ചറിയും:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
     - **Node version:** `22`
   - **Deploy site** ക്ലിക്ക് ചെയ്യുക.

3. **താനേ അപ്‌ഡേറ്റ് (Auto-Update on Push):**
   - ഇനി എപ്പോഴെല്ലാം നിങ്ങൾ GitHub-ലേക്ക് പുതിയ മാറ്റങ്ങൾ **push** ചെയ്യുന്നുവോ (അല്ലെങ്കിൽ AI Studio-യിൽ നിന്ന് GitHub-ലേക്ക് sync ചെയ്യുന്നുവോ), Netlify **സ്വയം പുതിയ ബിൽഡ് ചെയ്ത് വെബ്‌സൈറ്റ് അപ്‌ഡേറ്റ്** ചെയ്യും.

## കുറിപ്പ്
- `dist/` ഫോൾഡർ, `node_modules/`, `.env*` ഫയലുകൾ എന്നിവ `.gitignore`-ൽ ഉള്ളതിനാൽ GitHub-ലേക്ക് അബദ്ധത്തിൽ അപ്‌ലോഡ് ആകില്ല.
- ഭാവിയിൽ ഒരു ബാക്ക്‌എൻഡ് / സെർവർലെസ് API ബന്ധിപ്പിക്കുമ്പോൾ മാത്രം `CEO_NAME`, `CEO_PASSWORD` എന്നിവ സെർവർ Environment Variables ആയി നൽകുക (`VITE_` പ്രിഫിക്സ് ഒരിക്കലും ഉപയോഗിക്കരുത്).
