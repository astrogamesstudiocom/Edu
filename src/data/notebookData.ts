import { ChapterId, ComparisonRow, LearningNote, NotebookChapter } from '../types/notebook';

export const COVER_IMAGE_PATH = '/src/assets/images/egi_notebook_cover_1798636586671.jpg';

export const USER_QUICK_NOTES_TEXT = `Google AI Studio: പ്രോംപ്റ്റ് കൊടുത്ത് വെബ്സൈറ്റ് ജനറേറ്റ് ചെയ്യുക.
GitHub: സൈൻ ഇൻ ചെയ്ത് പുതിയ Repository (റെപ്പോസിറ്ററി) ഉണ്ടാക്കുക; വ്യക്തിഗത repo-കൾ മാറ്റിനിർത്തുക.
Netlify: അക്കൗണ്ട് ഉണ്ടാക്കി Start building വഴി GitHub-ലെ പ്രോജക്റ്റ് കണക്ട് ചെയ്ത് അപ്‌ലോഡ്/ഡിപ്ലോയ് ചെയ്യുക.
തിരിച്ചു പരിശോധന: ഡാഷ്ബോർഡിലെ My Apps വഴി ആപ്പ് തുറന്ന് അപ്ഡേറ്റുകൾ വരുത്തുക; ബിൽഡ്/അപ്‌ലോഡ് പിശകുകൾ വരുമ്പോൾ AI-യോട് ചോദിച്ച് ശരിയാക്കുക`;

export const NOTEBOOK_CHAPTERS: NotebookChapter[] = [
  {
    id: 'ai-studio-netlify',
    number: '01',
    shortTitle: 'AI Studio → GitHub → Netlify',
    title: 'Google AI Studio → GitHub → Netlify',
    englishTitle: "User's Hands-On Flow",
    categoryLabel: 'പ്രായോഗിക വർക്ക്‌ഫ്ലോ (Hands-On Flow)',
    readingMinutes: 6,
    description:
      'Google AI Studio ഉപയോഗിച്ച് വെബ്‌സൈറ്റ് നിർമ്മിച്ച്, GitHub റെപ്പോസിറ്ററിയിലേക്ക് സേവ് ചെയ്ത്, Netlify വഴി സൗജന്യമായും എളുപ്പത്തിലും ലൈവ് (Live) ആക്കുന്ന പൂർണ്ണ ഘട്ടം ഘട്ടമായുള്ള പഠനക്കുറിപ്പ്.',
    overviewPoints: [
      'പ്രോംപ്റ്റ് (Prompt) നൽകി ആദ്യ വെബ്‌സൈറ്റ് മോഡൽ വേഗത്തിൽ തയ്യാറാക്കാം.',
      'GitHub വഴി കോഡിന് സുരക്ഷിതമായ ബാക്കപ്പും വേർഷൻ നിയന്ത്രണവും (Version Control) ലഭിക്കും.',
      'Netlify വഴി GitHub-ലെ പ്രോജക്റ്റ് ഓട്ടോമാറ്റിക്കായി ബിൽഡ് ചെയ്ത് പബ്ലിഷ് (Deploy) ചെയ്യാം.',
    ],
    quickNoteBlock: {
      title: 'ചുരുക്കത്തിലുള്ള മലയാളം നോട്ട്ബുക്ക് കുറിപ്പ് (Quick Malayalam Note)',
      subtitle: 'പഠിക്കാനും വേഗത്തിൽ കോപ്പി ചെയ്ത് ഉപയോഗിക്കാനും തയ്യാറാക്കിയ സംഗ്രഹം',
      lines: [
        'Google AI Studio: പ്രോംപ്റ്റ് കൊടുത്ത് വെബ്സൈറ്റ് ജനറേറ്റ് ചെയ്യുക.',
        'GitHub: സൈൻ ഇൻ ചെയ്ത് പുതിയ Repository (റെപ്പോസിറ്ററി) ഉണ്ടാക്കുക; വ്യക്തിഗത repo-കൾ മാറ്റിനിർത്തുക.',
        'Netlify: അക്കൗണ്ട് ഉണ്ടാക്കി Start building വഴി GitHub-ലെ പ്രോജക്റ്റ് കണക്ട് ചെയ്ത് അപ്‌ലോഡ്/ഡിപ്ലോയ് ചെയ്യുക.',
        'തിരിച്ചു പരിശോധന: ഡാഷ്ബോർഡിലെ My Apps വഴി ആപ്പ് തുറന്ന് അപ്ഡേറ്റുകൾ വരുത്തുക; ബിൽഡ്/അപ്‌ലോഡ് പിശകുകൾ വരുമ്പോൾ AI-യോട് ചോദിച്ച് ശരിയാക്കുക',
      ],
      fullText: USER_QUICK_NOTES_TEXT,
    },
    verificationBox: {
      title: 'തിരിച്ചു പരിശോധന ഓർമ്മപ്പെടുത്തൽ (Verification Reminder)',
      body: 'Google AI Studio, GitHub, Netlify എന്നിവയിലെ മെനു പേരുകൾ (Menu labels) അപ്‌ഡേറ്റുകൾക്കനുസരിച്ച് ചെറുതായി മാറാൻ സാധ്യതയുണ്ട്. അതിനാൽ ഓരോ ഘട്ടത്തിലും ലൈവ് ബട്ടൺ പേരുകൾ (Live button names) നോക്കി ഉറപ്പുവരുത്തുക.',
      items: [
        'ക്ലയന്റ് കോഡിൽ (Frontend / Client code) ഒരിക്കലും API കീകൾ (API Keys), പാസ്‌വേഡുകൾ എന്നിവ നേരിട്ട് എഴുതിവെക്കരുത് (Hardcode ചെയ്യരുത്).',
        'സെക്യൂർ കീകൾ എപ്പോഴും Netlify Environment Variables അല്ലെങ്കിൽ സെർവർ സൈഡ് (Server-side) വഴിയാണ് നൽകേണ്ടത്.',
        'വ്യക്തിഗത GitHub റെപ്പോസിറ്ററികൾ (Personal repos) ക്ലയന്റ് അല്ലെങ്കിൽ ഓർഗനൈസേഷൻ (Client / Org) റെപ്പോസിറ്ററികളിൽ നിന്ന് എപ്പോഴും വേർതിരിച്ച് സൂക്ഷിക്കുക.',
      ],
    },
    steps: [
      {
        id: 'ai-step-1',
        stepNumber: 1,
        title: 'വെബ്‌സൈറ്റ് മോഡൽ ജനറേറ്റ് ചെയ്യുക',
        englishSubtitle: 'Open Google AI Studio & Enter Prompt',
        summary:
          'Google AI Studio തുറന്ന്, നിങ്ങൾക്ക് വേണ്ട വെബ്‌സൈറ്റ് മോഡലിനുള്ള വ്യക്തമായ പ്രോംപ്റ്റ് (Prompt) നൽകുക; തുടർന്ന് ആപ്പ് ജനറേറ്റ് (Generate) ചെയ്യാൻ അനുവദിക്കുക.',
        details: [
          'ആവശ്യമായ പേജുകൾ, ഭാഷ (ഉദാ: മലയാളം), നിറങ്ങൾ, ഫീച്ചറുകൾ എന്നിവ ചുരുക്കമായും വ്യക്തമായും പ്രോംപ്റ്റിൽ എഴുതുക.',
          'വെബ്‌സൈറ്റ് പ്രിവ്യൂ (Preview) വന്നതിനുശേഷം ബട്ടണുകളും മൊബൈൽ കാഴ്ചയും (Responsive layout) ശരിയായി പ്രവർത്തിക്കുന്നുണ്ടോ എന്ന് പരിശോധിക്കുക.',
          'മാറ്റങ്ങൾ വേണമെങ്കിൽ തുടർ പ്രോംപ്റ്റുകൾ (Follow-up prompts) നൽകി മെച്ചപ്പെടുത്തുക.',
        ],
        copyText:
          'Step 1 — Google AI Studio: Google AI Studio തുറന്ന് വെബ്‌സൈറ്റിനുള്ള വ്യക്തമായ പ്രോംപ്റ്റ് (Prompt) നൽകുക. ജനറേറ്റ് ചെയ്ത പ്രിവ്യൂ (Preview) മൊബൈലിലും ഡെസ്ക്ടോപ്പിലും പരിശോധിക്കുക.',
      },
      {
        id: 'ai-step-2',
        stepNumber: 2,
        title: 'GitHub കണ്ടെത്തി സൈൻ ഇൻ ചെയ്യുക',
        englishSubtitle: 'Settings → GitHub Sign In & Repository',
        summary:
          'സൈഡ് / മുകളിൽ ഇടതുവശത്തെ മെനു ഓപ്ഷനുകളിൽ (Side / Top-left Menu) നിന്ന് Settings തുറന്ന് GitHub കണ്ടെത്തുക.',
        details: [
          'GitHub അക്കൗണ്ടിൽ സൈൻ ഇൻ (Sign in) ചെയ്തിട്ടില്ലെങ്കിൽ ആദ്യം സൈൻ ഇൻ ചെയ്യുക.',
          'പുതിയൊരു Repository (റെപ്പോസിറ്ററി) ഉണ്ടാക്കുക അല്ലെങ്കിൽ കണക്ട് ചെയ്യാനുള്ള തയ്യാറെടുപ്പ് നടത്തുക.',
          'വ്യക്തിഗത പ്രോജക്റ്റുകൾക്ക് പ്രത്യേകം repo പേരുകൾ നൽകുന്നതാണ് നല്ലത്.',
        ],
        callout: {
          type: 'info',
          title: 'പദക്കുറിപ്പ് (Term Clarification)',
          body: 'യഥാർത്ഥ വോയ്സ് കുറിപ്പിൽ "റെസ്പോൺസിബിലിറ്റി" എന്ന് കേട്ടിരുന്ന പദത്തിന്റെ ശരിയായ സാങ്കേതിക രൂപം Repository (റെപ്പോസിറ്ററി) എന്നാണ്. പ്രോജക്റ്റിന്റെ കോഡ് ഫയലുകൾ സൂക്ഷിക്കുന്ന ഫോൾഡറാണ് Repository.',
        },
        copyText:
          'Step 2 — GitHub: Settings മെനുവിലൂടെ GitHub തുറക്കുക. സൈൻ ഇൻ ചെയ്തിട്ടില്ലെങ്കിൽ Sign in ചെയ്ത് പുതിയ Repository (റെപ്പോസിറ്ററി) ഉണ്ടാക്കുക. (വോയ്സ് കുറിപ്പിലെ "റെസ്പോൺസിബിലിറ്റി" = Repository).',
      },
      {
        id: 'ai-step-3',
        stepNumber: 3,
        title: 'Netlify അക്കൗണ്ട് ഉണ്ടാക്കുക',
        englishSubtitle: 'Close All → Search Netlify → Sign Up',
        summary:
          'Close All നൽകി തിരികെ Google-ലേക്ക് പോവുക. അവിടെ "Netlify" എന്ന് തിരയുക (Search), തുടർന്ന് സൈൻ ഇൻ (Sign in) ചെയ്ത് പുതിയൊരു അക്കൗണ്ട് (Account) ഉണ്ടാക്കുക.',
        details: [
          'Netlify സൈറ്റിൽ "Continue with GitHub" ഓപ്ഷൻ ഉപയോഗിച്ചാൽ പിന്നീട് Repository കണക്ട് ചെയ്യാൻ വളരെ എളുപ്പമാകും.',
          'സൈൻ അപ്പ് സമയത്ത് ഇമെയിൽ വെരിഫിക്കേഷൻ (Email verification) ചോദിച്ചാൽ അത് പൂർത്തിയാക്കുക.',
          'ഇതോടെ നിങ്ങളുടെ സൗജന്യ ഡിപ്ലോയ്മെന്റ് ഡാഷ്‌ബോർഡ് (Deployment Dashboard) തയ്യാറാകും.',
        ],
        copyText:
          'Step 3 — Netlify Account: Close All നൽകി തിരികെ Google-ൽ പോയി Netlify എന്ന് തിരയുക. സൈൻ ഇൻ ചെയ്ത് അക്കൗണ്ട് ഉണ്ടാക്കുക (GitHub വഴി ലോഗിൻ ചെയ്യുന്നത് സൗകര്യപ്രദമാണ്).',
      },
      {
        id: 'ai-step-4',
        stepNumber: 4,
        title: 'My Apps വഴി Repository നിർമ്മിക്കുക',
        englishSubtitle: 'AI Studio Dashboard → My Apps → Settings → GitHub',
        summary:
          'വീണ്ടും Close All നൽകി, Google AI Studio ഡാഷ്‌ബോർഡ് (Dashboard) → My Apps → നിങ്ങൾ നിർമ്മിച്ച ആപ്പ് തിരഞ്ഞെടുക്കുക → Settings → GitHub → പുതിയ Repository നിർമ്മിക്കുക.',
        details: [
          'Repository-ക്ക് എളുപ്പത്തിൽ തിരിച്ചറിയാവുന്ന പേര് (ഉദാ: egi-malayalam-notebook) നൽകുക.',
          'സ്വകാര്യ കുറിപ്പുകളോ ടെസ്റ്റ് പ്രോജക്റ്റുകളോ ആണെങ്കിൽ Private Repository തിരഞ്ഞെടുക്കാം.',
          'കണക്ഷൻ പൂർത്തിയാക്കിയാൽ GitHub അക്കൗണ്ടിൽ ആ പ്രോജക്റ്റിന്റെ കോഡ് ഫയലുകൾ വന്നോ എന്ന് ഒന്ന് തുറന്നു നോക്കുക.',
        ],
        copyText:
          'Step 4 — Create Repository: Google AI Studio Dashboard → My Apps → നിങ്ങളുടെ ആപ്പ് → Settings → GitHub → പുതിയ Repository (റെപ്പോസിറ്ററി) നിർമ്മിക്കുക.',
      },
      {
        id: 'ai-step-5',
        stepNumber: 5,
        title: 'Netlify-യിൽ പ്രോജക്റ്റ് അപ്‌ലോഡ്/ഡിപ്ലോയ് ചെയ്യുക',
        englishSubtitle: 'Netlify → Start Building → Import from GitHub',
        summary:
          'Netlify-യിലേക്ക് പോയി Start building തിരഞ്ഞെടുക്കുക, തുടർന്ന് GitHub-ൽ നിന്ന് നിങ്ങളുടെ പ്രോജക്റ്റ് Repository ഇംപോർട്ട് / അപ്‌ലോഡ് (Import / Deploy) ചെയ്യുക.',
        details: [
          'ചെറിയ അപ്‌ലോഡ് അല്ലെങ്കിൽ ബിൽഡ് (Upload / Build) വിശദാംശങ്ങൾ (ഉദാ: Build command, Publish directory) പഠിക്കുന്ന സമയത്ത് AI-യോട് ചോദിച്ച് ശരിയാക്കുക.',
          'വ്യക്തിഗത GitHub റെപ്പോസിറ്ററികൾ (Personal repositories) ക്ലയന്റ്/ഓർഗനൈസേഷൻ (Client / Org) റെപ്പോസിറ്ററികളിൽ നിന്ന് എപ്പോഴും മാറ്റിനിർത്തി വേർതിരിച്ച് സൂക്ഷിക്കുക.',
          'പിന്നീട് വെബ്‌സൈറ്റിൽ മാറ്റം വരുത്താൻ ഡാഷ്‌ബോർഡിലെ My Apps വഴി ആപ്പ് തുറന്ന് അപ്ഡേറ്റുകൾ വരുത്തുക.',
        ],
        callout: {
          type: 'warning',
          title: 'പ്രധാന സുരക്ഷാ കുറിപ്പ് (Isolation & Keys)',
          body: 'Personal repo-കളും Client/Org repo-കളും ഒരിക്കലും ഒരുമിച്ച് കലർത്തരുത്. കൂടാതെ GitHub-ലേക്ക് കോഡ് അയക്കുന്നതിന് മുമ്പ് .env ഫയലുകളും API കീകളും ഒഴിവാക്കിയിട്ടുണ്ടെന്ന് ഉറപ്പുവരുത്തുക.',
        },
        snippet: {
          title: 'Netlify React / Vite ബിൽഡ് ക്രമീകരണം (netlify.toml)',
          language: 'toml',
          code: `[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`,
          note: 'React + Vite ആപ്പ് Netlify-യിൽ പബ്ലിഷ് ചെയ്യുമ്പോൾ റൗട്ടിംഗ് (Routing) പിശകുകൾ ഒഴിവാക്കാൻ ഈ ഫയൽ സഹായിക്കും.',
        },
        copyText:
          'Step 5 — Deploy on Netlify: Netlify → Start building → GitHub-ൽ നിന്ന് Repository ഇംപോർട്ട് ചെയ്യുക. ചെറിയ build/upload പിശകുകൾ വരുമ്പോൾ AI-യോട് ചോദിച്ച് ശരിയാക്കുക. Personal repo-കളും Client/Org repo-കളും വേർതിരിച്ച് സൂക്ഷിക്കുക.',
      },
    ],
    checklist: [
      'Google AI Studio-ൽ വെബ്‌സൈറ്റ് പ്രിവ്യൂ പരിശോധിച്ചു',
      'GitHub-ൽ സൈൻ ഇൻ ചെയ്ത് പുതിയ Repository നിർമ്മിച്ചു',
      'വ്യക്തിഗത repo-കൾ Client/Org repo-കളിൽ നിന്ന് മാറ്റിനിർത്തി',
      'API കീകൾ ക്ലയന്റ് കോഡിൽ ഇല്ലെന്ന് ഉറപ്പുവരുത്തി',
      'Netlify Start building വഴി ലൈവ് URL ലഭിച്ചു',
    ],
  },
  {
    id: 'wordpress',
    number: '02',
    shortTitle: 'WordPress നോട്ട്ബുക്ക്',
    title: 'WordPress നോട്ട്ബുക്ക്',
    englishTitle: 'Step-by-step WordPress Study Guide',
    categoryLabel: 'CMS & ബ്ലോഗ് പഠനസഹായി',
    readingMinutes: 8,
    description:
      'ലോക്കൽ സെറ്റപ്പ് മുതൽ തീമുകൾ, ചൈൽഡ് തീമുകൾ, പ്ലഗിന്നുകൾ, സുരക്ഷ, ബാക്കപ്പ്, മൈഗ്രേഷൻ, SEO / Google Search Console തയ്യാറെടുപ്പ് വരെയുള്ള സമ്പൂർണ്ണ WordPress പഠനക്കുറിപ്പ്.',
    overviewPoints: [
      'ഹോസ്റ്റിംഗ് വാങ്ങുന്നതിന് മുമ്പ് LocalWP അല്ലെങ്കിൽ XAMPP ഉപയോഗിച്ച് കമ്പ്യൂട്ടറിൽ സൗജന്യമായി പഠിക്കാം.',
      'മാറ്റങ്ങൾ നേരിട്ട് പ്രധാന തീമിൽ (Parent Theme) ചെയ്യാതെ Child Theme ഉപയോഗിക്കണം.',
      'അനാവശ്യ പ്ലഗിന്നുകൾ കുറയ്ക്കുന്നതും കൃത്യമായ ബാക്കപ്പും സൈറ്റിന്റെ സുരക്ഷ വർദ്ധിപ്പിക്കും.',
    ],
    steps: [
      {
        id: 'wp-step-1',
        stepNumber: 1,
        title: 'ലോക്കൽ സെറ്റപ്പ് (Local Setup)',
        englishSubtitle: 'XAMPP / Local by Flywheel',
        summary:
          'ഇന്റർനെറ്റ് ചെലവില്ലാതെ കമ്പ്യൂട്ടറിൽ തന്നെ WordPress ഇൻസ്റ്റാൾ ചെയ്ത് പരീക്ഷണങ്ങൾ നടത്താൻ XAMPP അല്ലെങ്കിൽ Local (LocalWP) ഉപയോഗിക്കുക.',
        details: [
          'തുടക്കക്കാർക്ക് Local (LocalWP) ആണ് ഏറ്റവും എളുപ്പം — ഒരൊറ്റ ക്ലിക്കിൽ PHP, MySQL, SSL എന്നിവ സജ്ജമാകും.',
          'XAMPP ഉപയോഗിക്കുമ്പോൾ Apache, MySQL എന്നിവ സ്റ്റാർട്ട് ചെയ്ത് phpMyAdmin-ൽ പുതിയൊരു ഡാറ്റാബേസ് നിർമ്മിച്ച് WordPress ഫയലുകൾ htdocs ഫോൾഡറിൽ ഇടുക.',
          'Admin Username ആയി "admin" പോലുള്ള എളുപ്പമുള്ള പേരുകൾ ഒഴിവാക്കി ശക്തമായ പാസ്‌വേഡ് നൽകുക.',
        ],
        copyText:
          'WordPress Step 1 — Local Setup: LocalWP അല്ലെങ്കിൽ XAMPP ഉപയോഗിച്ച് കമ്പ്യൂട്ടറിൽ WordPress ഇൻസ്റ്റാൾ ചെയ്യുക. XAMPP-ൽ Apache + MySQL സ്റ്റാർട്ട് ചെയ്ത് പുതിയ ഡാറ്റാബേസ് നിർമ്മിക്കുക.',
      },
      {
        id: 'wp-step-2',
        stepNumber: 2,
        title: 'ഡാഷ്‌ബോർഡ് അവലോകനം (Dashboard Overview)',
        englishSubtitle: 'Posts, Pages, Comments, Users & Settings',
        summary:
          'WordPress /wp-admin വഴി ലോഗിൻ ചെയ്താൽ കാണുന്ന പ്രധാന മെനു വിഭാഗങ്ങൾ തിരിച്ചറിയുക.',
        details: [
          'Posts: ബ്ലോഗ് ലേഖനങ്ങളും അപ്‌ഡേറ്റുകളും (Categories, Tags ഉൾപ്പെടെ).',
          'Pages: Home, About, Contact പോലെയുള്ള സ്ഥിരമായ പേജുകൾ.',
          'Settings → Permalinks: SEO-യ്ക്ക് അനുയോജ്യമായ "Post name" URL ശൈലി ആദ്യം തന്നെ തിരഞ്ഞെടുക്കുക.',
        ],
        copyText:
          'WordPress Step 2 — Dashboard: Posts (ബ്ലോഗുകൾ), Pages (സ്ഥിര പേജുകൾ), Settings → Permalinks (Post name) എന്നിവയാണ് പ്രധാന ക്രമീകരണങ്ങൾ.',
      },
      {
        id: 'wp-step-3',
        stepNumber: 3,
        title: 'തീമുകളും ചൈൽഡ് തീമുകളും (Themes vs Child Themes)',
        englishSubtitle: 'Design Layer & Safe Customization',
        summary:
          'വെബ്‌സൈറ്റിന്റെ രൂപവും ഭാവവും നിശ്ചയിക്കുന്നത് Theme ആണ്. CSS അല്ലെങ്കിൽ PHP മാറ്റങ്ങൾ വരുത്താൻ എപ്പോഴും Child Theme ഉപയോഗിക്കുക.',
        details: [
          'Parent Theme നേരിട്ട് എഡിറ്റ് ചെയ്താൽ, അടുത്ത അപ്‌ഡേറ്റിൽ നിങ്ങളുടെ മാറ്റങ്ങൾ എല്ലാം നഷ്ടമാകും.',
          'Child Theme ഉപയോഗിക്കുമ്പോൾ അപ്‌ഡേറ്റുകൾ വന്നാലും നിങ്ങളുടെ കസ്റ്റം സ്റ്റൈലുകളും ഫംഗ്ഷനുകളും സുരക്ഷിതമായി നിലനിൽക്കും.',
          'ഭാരം കുറഞ്ഞതും വിശ്വസനീയവുമായ തീമുകൾ (ഉദാ: Astra, GeneratePress, Kadence) തിരഞ്ഞെടുക്കുക.',
        ],
        snippet: {
          title: 'Child Theme style.css ഹെഡർ മാതൃക',
          language: 'css',
          code: `/*
 Theme Name:   My Custom Child Theme
 Template:     twentytwentyfour
 Version:      1.0.0
*/`,
          note: 'Template എന്ന ഭാഗത്ത് പ്രധാന (Parent) തീമിന്റെ കൃത്യമായ ഫോൾഡർ പേര് നൽകണം.',
        },
        copyText:
          'WordPress Step 3 — Themes vs Child Themes: നേരിട്ട് Parent Theme എഡിറ്റ് ചെയ്യരുത്. കസ്റ്റം മാറ്റങ്ങൾക്കായി എപ്പോഴും Child Theme നിർമ്മിച്ച് ഉപയോഗിക്കുക.',
      },
      {
        id: 'wp-step-4',
        stepNumber: 4,
        title: 'പ്ലഗിന്നുകൾ (Plugins)',
        englishSubtitle: 'Adding Features Carefully',
        summary:
          'വെബ്‌സൈറ്റിൽ പുതിയ സൗകര്യങ്ങൾ (ഉദാ: Contact form, SEO, Backup, Security) ചേർക്കാൻ Plugins ഉപയോഗിക്കുന്നു.',
        details: [
          'അത്യാവശ്യമുള്ള പ്ലഗിന്നുകൾ മാത്രം ഇൻസ്റ്റാൾ ചെയ്യുക; അധിക പ്ലഗിന്നുകൾ സൈറ്റിന്റെ വേഗത കുറയ്ക്കും.',
          'ഇൻസ്റ്റാൾ ചെയ്യുന്നതിന് മുമ്പ് Ratings, Active Installations, Last Updated തീയതി എന്നിവ പരിശോധിക്കുക.',
          'ഉപയോഗിക്കാത്ത പ്ലഗിന്നുകൾ Deactivate ചെയ്യുന്നതിനൊപ്പം Delete ചെയ്തും കളയുക.',
        ],
        copyText:
          'WordPress Step 4 — Plugins: അത്യാവശ്യമായ പ്ലഗിന്നുകൾ മാത്രം ഉപയോഗിക്കുക. ഇൻസ്റ്റാൾ ചെയ്യുന്നതിന് മുമ്പ് Last Updated തീയതിയും റേറ്റിംഗും പരിശോധിക്കുക.',
      },
      {
        id: 'wp-step-5',
        stepNumber: 5,
        title: 'മീഡിയയും മെനുകളും (Media & Menus)',
        englishSubtitle: 'Optimized Images & Clear Navigation',
        summary:
          'Media Library വഴി ചിത്രങ്ങളും ഫയലുകളും, Appearance → Menus (അല്ലെങ്കിൽ Site Editor) വഴി നാവിഗേഷനും ക്രമീകരിക്കുക.',
        details: [
          'ചിത്രങ്ങൾ അപ്‌ലോഡ് ചെയ്യുന്നതിന് മുമ്പ് വലുപ്പം കുറയ്ക്കുക (Compress ചെയ്യുക — WebP ഫോർമാറ്റ് മികച്ചതാണ്).',
          'എല്ലാ ചിത്രങ്ങൾക്കും വ്യക്തമായ Alt Text നൽകുന്നത് SEO-യ്ക്കും പ്രവേശനക്ഷമതയ്ക്കും (Accessibility) സഹായകമാണ്.',
          'മെനുകൾ ചെറുതും വ്യക്തവുമാക്കി (4–6 പ്രധാന ലിങ്കുകൾ) മൊബൈലിലും എളുപ്പത്തിൽ ഉപയോഗിക്കാൻ സജ്ജമാക്കുക.',
        ],
        copyText:
          'WordPress Step 5 — Media & Menus: ചിത്രങ്ങൾ WebP ആക്കി വലുപ്പം കുറച്ച് Alt Text നൽകുക. നാവിഗേഷൻ മെനുകൾ ചെറുതും ലളിതവുമായി സൂക്ഷിക്കുക.',
      },
      {
        id: 'wp-step-6',
        stepNumber: 6,
        title: 'അടിസ്ഥാന സുരക്ഷ (Basic Security)',
        englishSubtitle: 'Strong Passwords, Updates & Backups',
        summary:
          'WordPress സൈറ്റുകൾ ഹാക്ക് ചെയ്യപ്പെടാതിരിക്കാൻ മൂന്ന് അടിസ്ഥാന ശീലങ്ങൾ എപ്പോഴും പാലിക്കുക.',
        details: [
          'ശക്തമായ പാസ്‌വേഡുകളും (Strong Passwords) Two-Factor Authentication (2FA) ഉം സജീവമാക്കുക.',
          'WordPress Core, Themes, Plugins എന്നിവ കൃത്യമായി അപ്‌ഡേറ്റ് ചെയ്യുക (അപ്‌ഡേറ്റിന് മുമ്പ് Backup എടുക്കുക).',
          'UpdraftPlus പോലുള്ള പ്ലഗിന്നുകൾ വഴി ഓട്ടോമാറ്റിക് ബാക്കപ്പുകൾ Google Drive പോലെ പുറത്തൊരു സ്ഥലത്തും സൂക്ഷിക്കുക.',
        ],
        copyText:
          'WordPress Step 6 — Basic Security: Strong passwords + 2FA, കൃത്യമായ Updates, പതിവായ Backups (Cloud-ൽ ഒരു പകർപ്പ്) എന്നിവ നിർബന്ധമായും പാലിക്കുക.',
      },
      {
        id: 'wp-step-7',
        stepNumber: 7,
        title: 'എക്സ്പോർട്ട് & മൈഗ്രേഷൻ (Exporting & Migrating)',
        englishSubtitle: 'Moving from Local to Live Hosting',
        summary:
          'ലോക്കൽ കമ്പ്യൂട്ടറിൽ പൂർത്തിയാക്കിയ സൈറ്റ് ലൈവ് ഹോസ്റ്റിംഗിലേക്ക് മാറ്റുന്നത് വളരെ ശ്രദ്ധയോടെ ചെയ്യേണ്ട ഘട്ടമാണ്.',
        details: [
          'Tools → Export വഴി പോസ്റ്റുകളും പേജുകളും മാത്രം XML ആയി മാറ്റാം; പൂർണ്ണ സൈറ്റിന് All-in-One WP Migration അല്ലെങ്കിൽ Duplicator ഉപയോഗിക്കാം.',
          'ലൈവ് സൈറ്റിലേക്ക് മാറ്റിയ ശേഷം Permalinks ഒരിക്കൽ കൂടി Save ചെയ്യുകയും Search & Replace വഴി പഴയ localhost URL-കൾ മാറ്റുകയും ചെയ്യുക.',
          'മൈഗ്രേഷൻ കഴിഞ്ഞ് എല്ലാ പേജുകളും ഫോമുകളും SSL (HTTPS) ലിങ്കുകളും ശരിയായി തുറക്കുന്നുണ്ടെന്ന് പരിശോധിക്കുക.',
        ],
        copyText:
          'WordPress Step 7 — Migration: പൂർണ്ണ മൈഗ്രേഷന് Duplicator അല്ലെങ്കിൽ All-in-One WP Migration ഉപയോഗിക്കുക. ശേഷം Permalinks Save ചെയ്യുകയും HTTPS/URL-കൾ പരിശോധിക്കുകയും ചെയ്യുക.',
      },
      {
        id: 'wp-step-8',
        stepNumber: 8,
        title: 'SEO & Google Search Console തയ്യാറെടുപ്പ്',
        englishSubtitle: 'Visibility & Indexing Readiness',
        summary:
          'വെബ്‌സൈറ്റ് Google തിരയലിൽ (Search) ശരിയായി കാണിക്കാൻ അടിസ്ഥാന SEO സജ്ജമാക്കുക.',
        details: [
          'Settings → Reading-ൽ "Discourage search engines from indexing this site" എന്ന ഓപ്ഷൻ ഓഫ് (Uncheck) ആണെന്ന് ഉറപ്പുവരുത്തുക.',
          'Rank Math അല്ലെങ്കിൽ Yoast SEO ഉപയോഗിച്ച് Title, Meta Description, XML Sitemap എന്നിവ തയ്യാറാക്കുക.',
          'Google Search Console-ൽ സൈറ്റ് Verify ചെയ്ത് sitemap_index.xml സമർപ്പിക്കുക (Submit ചെയ്യുക).',
        ],
        copyText:
          'WordPress Step 8 — SEO & Search Console: Search engine indexing ഓൺ ആക്കുക, XML Sitemap തയ്യാറാക്കുക, Google Search Console-ൽ സൈറ്റ് Verify ചെയ്ത് sitemap സമർപ്പിക്കുക.',
      },
    ],
    checklist: [
      'LocalWP / XAMPP വഴി ലോക്കൽ സെറ്റപ്പ് പൂർത്തിയാക്കി',
      'Permalinks "Post name" ആയി ക്രമീകരിച്ചു',
      'മാറ്റങ്ങൾക്ക് Child Theme തയ്യാറാക്കി',
      'അത്യാവശ്യ പ്ലഗിന്നുകളും ഓട്ടോമാറ്റിക് ബാക്കപ്പും സജ്ജമാക്കി',
      'Google Search Console-ൽ Sitemap സമർപ്പിക്കാൻ തയ്യാറാക്കി',
    ],
  },
  {
    id: 'sb',
    number: '03',
    shortTitle: 'SB (Spring Boot) നോട്ട്ബുക്ക്',
    title: 'SB നോട്ട്ബുക്ക് (Spring Boot / SB Admin)',
    englishTitle: 'Backend Architecture & Deployment Guide',
    categoryLabel: 'Java ബാക്ക്‌എൻഡ് API പഠനസഹായി',
    readingMinutes: 8,
    description:
      'Spring Boot (SB) പ്രോജക്റ്റ് ഘടന, കൺട്രോളറുകൾ, പ്രോപ്പർട്ടി പ്രൊഫൈലുകൾ, JAR പാക്കേജിംഗ്, പോർട്ട്/CORS പരിശോധന, ഫ്രണ്ട്‌എൻഡ്-ബാക്ക്‌എൻഡ് വേർതിരിക്കൽ എന്നിവയ്ക്കുള്ള പഠനക്കുറിപ്പ്.',
    overviewPoints: [
      'SB Admin UI അല്ലെങ്കിൽ React/Netlify ഫ്രണ്ട്‌എൻഡിനെ Spring Boot REST API-യിൽ നിന്ന് വേർതിരിച്ച് നിർമ്മിക്കുന്നത് പരിപാലനം എളുപ്പമാക്കും.',
      'dev, prod എന്നിങ്ങനെ വെവ്വേറെ Environment Profiles ഉപയോഗിച്ച് സുരക്ഷിതമായ കോൺഫിഗറേഷൻ നടത്താം.',
      'ഫ്രണ്ട്‌എൻഡും ബാക്ക്‌എൻഡും വ്യത്യസ്ത ഡൊമെയ്നുകളിൽ ആകുമ്പോൾ CORS കോൺഫിഗറേഷൻ നിർബന്ധമാണ്.',
    ],
    steps: [
      {
        id: 'sb-step-1',
        stepNumber: 1,
        title: 'പ്രോജക്റ്റ് ഘടന (Project Structure)',
        englishSubtitle: 'Controllers, Services, Repositories & Resources',
        summary:
          'Spring Initializr വഴി നിർമ്മിക്കുന്ന പ്രോജക്റ്റിലെ പ്രധാന ഫോൾഡറുകൾ വ്യക്തമായി വേർതിരിച്ച് സൂക്ഷിക്കുക.',
        details: [
          'controller/ — HTTP അഭ്യർത്ഥനകൾ (Requests) സ്വീകരിക്കാനും മറുപടി നൽകാനും.',
          'service/ — ബിസിനസ് ലോജിക് (Business Logic) എഴുതാനുള്ള ഭാഗം.',
          'repository/ — ഡാറ്റാബേസുമായി ബന്ധപ്പെടാൻ (JPA / Hibernate).',
          'src/main/resources/ — application.properties ഫയലും സ്റ്റാറ്റിക് ഫയലുകളും (SB Admin HTML/CSS/JS ഉപയോഗിക്കുന്നുണ്ടെങ്കിൽ).',
        ],
        snippet: {
          title: 'സാധാരണ Spring Boot ഫോൾഡർ ഘടന',
          language: 'text',
          code: `src/main/
├── java/com/egi/app/
│   ├── Application.java
│   ├── controller/
│   ├── service/
│   ├── repository/
│   └── model/
└── resources/
    ├── application.properties
    └── application-prod.properties`,
        },
        copyText:
          'SB Step 1 — Project Structure: controller (Routes), service (Logic), repository (DB), model (Entities), resources (properties) എന്നിങ്ങനെ ലെയറുകളായി കോഡ് വേർതിരിക്കുക.',
      },
      {
        id: 'sb-step-2',
        stepNumber: 2,
        title: 'കൺട്രോളറുകളും റൂട്ടുകളും (Controllers & Routes)',
        englishSubtitle: '@RestController, @GetMapping, @PostMapping',
        summary:
          'SB Admin ഡാഷ്‌ബോർഡിനോ React ആപ്പിനോ ഡാറ്റ നൽകാൻ REST കൺട്രോളറുകളും API എൻഡ്‌പോയിന്റുകളും നിർമ്മിക്കുക.',
        details: [
          'JSON ഡാറ്റ നൽകുന്ന API-കൾക്ക് @RestController ഉപയോഗിക്കുക (HTML ടെംപ്ലേറ്റുകൾ ആണെങ്കിൽ @Controller).',
          'GET (വായിക്കാൻ), POST (പുതിയത് ചേർക്കാൻ), PUT (അപ്‌ഡേറ്റ് ചെയ്യാൻ), DELETE (നീക്കം ചെയ്യാൻ) എന്നിവ ശരിയായ രീതിയിൽ വേർതിരിക്കുക.',
          'എല്ലാ API URL-കളും /api/v1/... എന്ന വ്യക്തമായ പാറ്റേണിൽ നൽകുന്നത് ഭാവിയിൽ സഹായകമാകും.',
        ],
        snippet: {
          title: 'ലളിതമായ Health Check & Notes Controller',
          language: 'java',
          code: `@RestController
@RequestMapping("/api")
public class HealthController {

    @GetMapping("/health")
    public Map<String, String> check() {
        return Map.of("status", "ok", "service", "egi-api");
    }
}`,
        },
        copyText:
          'SB Step 2 — Controllers & Routes: REST API-കൾക്ക് @RestController ഉപയോഗിക്കുക. GET, POST, PUT, DELETE റൂട്ടുകൾ /api/... എന്ന വ്യക്തമായ പാറ്റേണിൽ നൽകുക.',
      },
      {
        id: 'sb-step-3',
        stepNumber: 3,
        title: 'Application Properties & Environment Profiles',
        englishSubtitle: 'dev vs prod Configuration',
        summary:
          'ഡെവലപ്‌മെന്റ് (Local), പ്രൊഡക്ഷൻ (Live) എന്നിവയ്ക്ക് വ്യത്യസ്ത ക്രമീകരണങ്ങൾ നൽകാൻ Spring Profiles ഉപയോഗിക്കുക.',
        details: [
          'application-dev.properties ലോക്കൽ ഡാറ്റാബേസിനും ഡീബഗ് ലോഗുകൾക്കും ഉപയോഗിക്കുക.',
          'application-prod.properties-ൽ പാസ്‌വേഡുകളും DB URL-കളും നേരിട്ട് എഴുതാതെ Environment Variables (${DB_URL}) വഴി നൽകുക.',
          'SPRING_PROFILES_ACTIVE=prod എന്ന വേരിയബിൾ വഴി പ്രൊഡക്ഷൻ മോഡ് സജീവമാക്കുക.',
        ],
        snippet: {
          title: 'Environment Variables ഉപയോഗിച്ചുള്ള application-prod.properties',
          language: 'properties',
          code: `server.port=\${PORT:8080}
spring.datasource.url=\${DB_URL}
spring.datasource.username=\${DB_USER}
spring.datasource.password=\${DB_PASSWORD}`,
        },
        copyText:
          'SB Step 3 — Profiles: application-dev.properties, application-prod.properties എന്നിവ വേർതിരിക്കുക. രഹസ്യ വിവരങ്ങൾ എപ്പോഴും ${ENV_VAR} വഴി മാത്രം നൽകുക.',
      },
      {
        id: 'sb-step-4',
        stepNumber: 4,
        title: 'റണ്ണബിൾ പാക്കേജ് ബിൽഡ് ചെയ്യൽ (Building Runnable Packages)',
        englishSubtitle: 'Maven / Gradle Executable JAR',
        summary:
          'സെർവറിൽ പ്രവർത്തിപ്പിക്കാൻ വേണ്ടി പ്രോജക്റ്റിനെ ഒരൊറ്റ executable JAR ഫയലായി ബിൽഡ് ചെയ്യുക.',
        details: [
          'Maven പ്രോജക്റ്റിൽ "mvn clean package" റൺ ചെയ്താൽ target/ ഫോൾഡറിൽ .jar ഫയൽ ലഭിക്കും.',
          'പരിശോധിക്കാൻ "java -jar target/app.jar" നൽകി ആപ്പ് സ്റ്റാർട്ട് ആകുന്നുണ്ടോ എന്ന് ഉറപ്പാക്കുക.',
          'Docker അല്ലെങ്കിൽ Cloud Java ഹോസ്റ്റിംഗിൽ (ഉദാ: Render, Railway, Cloud Run) ഈ JAR ഫയലാണ് ഡിപ്ലോയ് ചെയ്യുന്നത്.',
        ],
        snippet: {
          title: 'Maven ബിൽഡ് & റൺ കമാൻഡുകൾ',
          language: 'bash',
          code: `# Build runnable JAR
mvn clean package -DskipTests

# Run locally with prod profile
SPRING_PROFILES_ACTIVE=prod java -jar target/*.jar`,
        },
        copyText:
          'SB Step 4 — Build Package: mvn clean package ഉപയോഗിച്ച് JAR ഫയൽ നിർമ്മിച്ച് java -jar target/*.jar വഴി ലോക്കലായി പരിശോധിക്കുക.',
      },
      {
        id: 'sb-step-5',
        stepNumber: 5,
        title: 'പോർട്ടുകളും CORS പരിശോധനയും (Checking Ports & CORS)',
        englishSubtitle: 'Avoiding Blocked Frontend Requests',
        summary:
          'Netlify-യിൽ ഹോസ്റ്റ് ചെയ്ത ഫ്രണ്ട്‌എൻഡ് മറ്റൊരു സെർവറിലുള്ള Spring Boot API വിളിക്കുമ്പോൾ പോർട്ടും CORS-ഉം നിർബന്ധമായി പരിശോധിക്കുക.',
        details: [
          'ഡിഫോൾട്ട് ആയി Spring Boot പ്രവർത്തിക്കുന്നത് port 8080-ലാണ്; ഹോസ്റ്റിംഗ് നൽകുന്ന $PORT വേരിയബിൾ സ്വീകരിക്കാൻ സജ്ജമാക്കുക.',
          'CORS-ൽ allowedOrigins("*") ഒഴിവാക്കി, നിങ്ങളുടെ കൃത്യമായ Netlify URL (ഉദാ: https://your-app.netlify.app) മാത്രം അനുവദിക്കുക.',
          'Authorization ഹെഡറുകൾ അല്ലെങ്കിൽ Cookies ഉപയോഗിക്കുന്നുണ്ടെങ്കിൽ allowCredentials ക്രമീകരണവും കൃത്യമായി പരിശോധിക്കുക.',
        ],
        snippet: {
          title: 'CORS സുരക്ഷിത കോൺഫിഗറേഷൻ മാതൃക',
          language: 'java',
          code: `@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("https://your-site.netlify.app")
            .allowedMethods("GET", "POST", "PUT", "DELETE");
    }
}`,
        },
        copyText:
          'SB Step 5 — Ports & CORS: server.port=${PORT:8080} ഉപയോഗിക്കുക. CORS-ൽ കൃത്യമായ Frontend URL (Netlify domain) മാത്രം അനുവദിക്കുക.',
      },
      {
        id: 'sb-step-6',
        stepNumber: 6,
        title: 'ഫ്രണ്ട്‌എൻഡും ബാക്ക്‌എൻഡ് API-യും വേർതിരിക്കൽ',
        englishSubtitle: 'Separating Frontend (Netlify) & Backend APIs',
        summary:
          'Netlify-യിൽ സ്റ്റാറ്റിക് ഫ്രണ്ട്‌എൻഡ് മാത്രം ഡിപ്ലോയ് ചെയ്യാം; Spring Boot പോലുള്ള Java API-കൾ പ്രത്യേക ബാക്ക്‌എൻഡ് സെർവറിലാണ് ഹോസ്റ്റ് ചെയ്യേണ്ടത്.',
        details: [
          'Frontend (React/Vite അല്ലെങ്കിൽ SB Admin static files) → Netlify / Cloudflare Pages.',
          'Backend API (Spring Boot JAR) → Railway / Render / Cloud Run / VPS.',
          'ഫ്രണ്ട്‌എൻഡ് കോഡിൽ API വിലാസം VITE_API_BASE_URL എന്ന എൻവയോൺമെന്റ് വേരിയബിൾ വഴി മാത്രം നൽകുക.',
        ],
        copyText:
          'SB Step 6 — Separate Hosting: ഫ്രണ്ട്‌എൻഡ് (Netlify) സ്റ്റാറ്റിക് ആയി ഹോസ്റ്റ് ചെയ്യുക. Spring Boot API പ്രത്യേക Java സെർവറിൽ (Render / Railway / Cloud Run) ഹോസ്റ്റ് ചെയ്ത് VITE_API_BASE_URL വഴി ബന്ധിപ്പിക്കുക.',
      },
    ],
    checklist: [
      'Controller / Service / Repository ഫോൾഡറുകൾ വേർതിരിച്ചു',
      'application-prod.properties-ൽ API/DB secrets hardcoded അല്ല',
      'mvn clean package വഴി JAR ഫയൽ വിജയകരമായി ബിൽഡ് ചെയ്തു',
      'CORS allowedOrigins-ൽ കൃത്യമായ Frontend ഡൊമെയ്ൻ ചേർത്തു',
      'Frontend-ഉം Backend API-യും വേർതിരിച്ച് ഹോസ്റ്റ് ചെയ്യാൻ പ്ലാൻ ചെയ്തു',
    ],
  },
  {
    id: 'php',
    number: '04',
    shortTitle: 'PHP നോട്ട്ബുക്ക്',
    title: 'PHP നോട്ട്ബുക്ക്',
    englishTitle: 'Core PHP & Secure Hosting Guide',
    categoryLabel: 'സെർവർ-സൈഡ് സ്ക്രിപ്റ്റിംഗ് പഠനസഹായി',
    readingMinutes: 7,
    description:
      'ലോക്കൽ PHP സെർവർ, റൂട്ടിംഗും HTML ഫോമുകളും, PDO ഡാറ്റാബേസ് അടിസ്ഥാനങ്ങൾ, XSS/CSRF സുരക്ഷ, .env വേരിയബിളുകൾ, ഹോസ്റ്റിംഗ് അപ്‌ലോഡ്, എറർ ലോഗിംഗ് എന്നിവയ്ക്കുള്ള പഠനക്കുറിപ്പ്.',
    overviewPoints: [
      'ചെറിയ വെബ്‌സൈറ്റുകൾക്കും ഫോമുകൾക്കും cPanel ഷെയർഡ് ഹോസ്റ്റിംഗിൽ PHP വളരെ വേഗത്തിൽ ഡിപ്ലോയ് ചെയ്യാം.',
      'SQL Injection തടയാൻ എപ്പോഴും PDO Prepared Statements ഉപയോഗിക്കുക.',
      'ലൈവ് സൈറ്റിൽ (Production) എററുകൾ സ്ക്രീനിൽ കാണിക്കാതെ ലോഗ് ഫയലിൽ (Error Log) മാത്രം രേഖപ്പെടുത്തുക.',
    ],
    steps: [
      {
        id: 'php-step-1',
        stepNumber: 1,
        title: 'ലോക്കൽ സെർവർ സെറ്റപ്പ് (Local Server Setup)',
        englishSubtitle: 'PHP Built-in Server / XAMPP / Laragon',
        summary:
          'കോഡ് വേഗത്തിൽ പരിശോധിക്കാൻ PHP ബിൽറ്റ്-ഇൻ സെർവർ അല്ലെങ്കിൽ XAMPP / Laragon ഉപയോഗിക്കാം.',
        details: [
          'ടെർമിനലിൽ php -v എന്ന് നൽകി PHP ഇൻസ്റ്റാൾ ചെയ്തിട്ടുണ്ടോ എന്ന് ഉറപ്പാക്കുക.',
          'ലളിതമായ പ്രോജക്റ്റുകൾക്ക് MySQL ആവശ്യമില്ലെങ്കിൽ "php -S localhost:8000" ഏറ്റവും വേഗമുള്ള വഴിയാണ്.',
          'MySQL വേണ്ട പ്രോജക്റ്റുകൾക്ക് XAMPP അല്ലെങ്കിൽ Laragon (Windows-ൽ വളരെ മികച്ചത്) ഉപയോഗിക്കുക.',
        ],
        snippet: {
          title: 'PHP ലോക്കൽ സെർവർ സ്റ്റാർട്ട് ചെയ്യാൻ',
          language: 'bash',
          code: `php -v
php -S localhost:8000 -t public`,
          note: '-t public എന്നത് public/ ഫോൾഡറിനെ വെബ് റൂട്ട് ആയി ഉപയോഗിക്കാൻ സഹായിക്കുന്നു.',
        },
        copyText:
          'PHP Step 1 — Local Server: php -v പരിശോധിച്ച ശേഷം php -S localhost:8000 വഴി ലോക്കൽ സെർവർ സ്റ്റാർട്ട് ചെയ്യാം (MySQL വേണമെങ്കിൽ XAMPP/Laragon).',
      },
      {
        id: 'php-step-2',
        stepNumber: 2,
        title: 'റൂട്ടിംഗും HTML ഫോമുകളും (Routing & HTML Forms)',
        englishSubtitle: 'GET vs POST Request Handling',
        summary:
          'ഉപയോക്താക്കൾ നൽകുന്ന വിവരങ്ങൾ സ്വീകരിക്കാൻ GET, POST രീതികളുടെ വ്യത്യാസം കൃത്യമായി അറിയണം.',
        details: [
          'GET: തിരച്ചിൽ (Search), ഫിൽട്ടറുകൾ എന്നിവയ്ക്ക് മാത്രം ഉപയോഗിക്കുക (ഡാറ്റ URL-ൽ കാണാം).',
          'POST: ലോഗിൻ, രജിസ്ട്രേഷൻ, കോൺടാക്റ്റ് ഫോമുകൾ, ഡാറ്റാബേസ് സേവ് ചെയ്യലുകൾ എന്നിവയ്ക്ക് നിർബന്ധമായും POST ഉപയോഗിക്കുക.',
          'എല്ലാ റൂട്ടുകളും public/index.php എന്ന ഒരൊറ്റ ഫ്രണ്ട് കൺട്രോളറിലൂടെ (Front Controller) കടത്തിവിടുന്നത് വൃത്തിയുള്ള ഘടന നൽകും.',
        ],
        copyText:
          'PHP Step 2 — Routing & Forms: Search/Filter-ന് GET, സെൻസിറ്റീവ് ഡാറ്റയ്ക്കും ഫോമുകൾക്കും POST ഉപയോഗിക്കുക. റൂട്ടിംഗിന് public/index.php പാറ്റേൺ നല്ലതാണ്.',
      },
      {
        id: 'php-step-3',
        stepNumber: 3,
        title: 'PDO ഡാറ്റാബേസ് അടിസ്ഥാനങ്ങൾ (PDO Database Basics)',
        englishSubtitle: 'Prepared Statements Against SQL Injection',
        summary:
          'MySQL അല്ലെങ്കിൽ PostgreSQL ഡാറ്റാബേസുമായി സുരക്ഷിതമായി ബന്ധപ്പെടാൻ പഴയ mysql_* രീതികൾ ഒഴിവാക്കി PDO (PHP Data Objects) ഉപയോഗിക്കുക.',
        details: [
          'ഉപയോക്താവിൽ നിന്ന് ലഭിക്കുന്ന ഡാറ്റ ഒരിക്കലും SQL സ്ട്രിംഗിൽ നേരിട്ട് ചേർക്കരുത് (Concatenate ചെയ്യരുത്).',
          'എല്ലായ്‌പ്പോഴും Prepared Statements (:email അല്ലെങ്കിൽ ?) ഉപയോഗിക്കുക.',
          'PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION സെറ്റ് ചെയ്താൽ പിശകുകൾ കൃത്യമായി കൈകാര്യം ചെയ്യാം.',
        ],
        snippet: {
          title: 'സുരക്ഷിതമായ PDO Connection & Prepared Query',
          language: 'php',
          code: `$pdo = new PDO($dsn, $user, $pass, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);

$stmt = $pdo->prepare('SELECT id, name FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();`,
        },
        copyText:
          'PHP Step 3 — PDO Basics: SQL Injection തടയാൻ എപ്പോഴും PDO Prepared Statements (:param അല്ലെങ്കിൽ ?) ഉപയോഗിക്കുക.',
      },
      {
        id: 'php-step-4',
        stepNumber: 4,
        title: 'ഇൻപുട്ട് വാലിഡേഷൻ (Input Validation: XSS & CSRF)',
        englishSubtitle: 'Escaping Output & Protecting Forms',
        summary:
          'വെബ് ഫോമുകളിലൂടെയുള്ള സുരക്ഷാ ഭീഷണികളിൽ പ്രധാനപ്പെട്ടതാണ് XSS (Cross-Site Scripting) ഉം CSRF (Cross-Site Request Forgery) ഉം.',
        details: [
          'XSS തടയാൻ: ഉപയോക്താവ് നൽകിയ ടെക്സ്റ്റ് HTML-ൽ കാണിക്കുമ്പോൾ എപ്പോഴും htmlspecialchars() ഉപയോഗിക്കുക.',
          'CSRF തടയാൻ: എല്ലാ POST ഫോമുകളിലും session-ൽ സൂക്ഷിച്ച രഹസ്യ CSRF token ചേർത്ത് സെർവറിൽ ഒത്തുനോക്കുക.',
          'ഇമെയിൽ, സംഖ്യകൾ തുടങ്ങിയവ filter_var() ഉപയോഗിച്ച് വാലിഡേറ്റ് ചെയ്യുക.',
        ],
        snippet: {
          title: 'XSS Escaping ഉം CSRF Token പരിശോധനയും',
          language: 'php',
          code: `// Safe HTML output (XSS protection)
echo htmlspecialchars($name, ENT_QUOTES, 'UTF-8');

// Basic CSRF verification on POST
if (!hash_equals($_SESSION['csrf_token'] ?? '', $_POST['csrf_token'] ?? '')) {
    http_response_code(403);
    exit('Invalid CSRF token');
}`,
        },
        copyText:
          'PHP Step 4 — Validation: ഔട്ട്പുട്ടിന് htmlspecialchars() (XSS തടയാൻ) ഉം POST ഫോമുകൾക്ക് CSRF token പരിശോധനയും (hash_equals) ഉപയോഗിക്കുക.',
      },
      {
        id: 'php-step-5',
        stepNumber: 5,
        title: 'എൻവയോൺമെന്റ് വേരിയബിളുകൾ (Environment Variables)',
        englishSubtitle: 'Keeping Secrets Out of GitHub',
        summary:
          'ഡാറ്റാബേസ് പാസ്‌വേഡുകളും API കീകളും config.php ഫയലിൽ നേരിട്ട് എഴുതി GitHub-ലേക്ക് പുഷ് ചെയ്യരുത്.',
        details: [
          'vlucas/phpdotenv പോലുള്ള ലൈബ്രറി അല്ലെങ്കിൽ സെർവറിന്റെ Environment Variables ഉപയോഗിക്കുക.',
          '.env ഫയൽ .gitignore-ൽ ചേർക്കുകയും, പകരം മാതൃകയ്ക്കായി .env.example മാത്രം GitHub-ൽ ഇടുകയും ചെയ്യുക.',
          'പ്രൊഡക്ഷനിൽ public_html ഫോൾഡറിന് പുറത്ത് .env സൂക്ഷിക്കുന്നത് കൂടുതൽ സുരക്ഷിതമാണ്.',
        ],
        copyText:
          'PHP Step 5 — Env Vars: DB പാസ്‌വേഡുകളും API കീകളും .env ഫയലിൽ സൂക്ഷിച്ച് .gitignore-ൽ ചേർക്കുക. GitHub-ലേക്ക് .env.example മാത്രം അപ്‌ലോഡ് ചെയ്യുക.',
      },
      {
        id: 'php-step-6',
        stepNumber: 6,
        title: 'ഹോസ്റ്റിംഗിലേക്ക് അപ്‌ലോഡ് ചെയ്യൽ (Uploading to Hosting)',
        englishSubtitle: 'cPanel, FTP/SFTP & public_html',
        summary:
          'cPanel ഷെയർഡ് ഹോസ്റ്റിംഗിലോ VPS-ലോ PHP സൈറ്റ് സുരക്ഷിതമായി പബ്ലിഷ് ചെയ്യുക.',
        details: [
          'സാധാരണയായി public_html/ ഫോൾഡറിലാണ് പബ്ലിക് വെബ് ഫയലുകൾ (index.php, assets) അപ്‌ലോഡ് ചെയ്യേണ്ടത്.',
          'FTP-യ്ക്ക് പകരം എൻക്രിപ്റ്റ് ചെയ്ത SFTP ഉപയോഗിക്കുക; അല്ലെങ്കിൽ GitHub Deployment ഉപയോഗിക്കുക.',
          'ഹോസ്റ്റിംഗിലെ PHP പതിപ്പ് (ഉദാ: PHP 8.2+) ലോക്കൽ പതിപ്പിനോട് പൊരുത്തപ്പെടുന്നുണ്ടെന്ന് ഉറപ്പുവരുത്തുക.',
        ],
        copyText:
          'PHP Step 6 — Hosting Upload: SFTP/cPanel വഴി public_html-ൽ ഫയലുകൾ അപ്‌ലോഡ് ചെയ്യുക. ഹോസ്റ്റിംഗിലെ PHP പതിപ്പും .env ക്രമീകരണങ്ങളും ഉറപ്പുവരുത്തുക.',
      },
      {
        id: 'php-step-7',
        stepNumber: 7,
        title: 'അടിസ്ഥാന എറർ ലോഗിംഗ് (Basic Error Logging)',
        englishSubtitle: 'Hide Errors from Users, Log Them Privately',
        summary:
          'ലൈവ് സൈറ്റിൽ PHP പിശകുകളും ഫയൽ പാത്തുകളും സന്ദർശകർക്ക് കാണിച്ചാൽ അത് വലിയ സുരക്ഷാ പിഴവാണ്.',
        details: [
          'ലോക്കൽ ഡെവലപ്‌മെന്റിൽ മാത്രം display_errors = On ആക്കുക.',
          'പ്രൊഡക്ഷനിൽ (Live) display_errors = Off ഉം log_errors = On ഉം സെറ്റ് ചെയ്യുക.',
          'പിശകുകൾ public_html-ന് പുറത്തുള്ള ഒരു പ്രൈവറ്റ് ലോഗ് ഫയലിൽ രേഖപ്പെടുത്തി പതിവായി പരിശോധിക്കുക.',
        ],
        snippet: {
          title: 'പ്രൊഡക്ഷൻ എറർ ലോഗിംഗ് സജ്ജീകരണം',
          language: 'php',
          code: `ini_set('display_errors', '0');
ini_set('log_errors', '1');
ini_set('error_log', __DIR__ . '/../logs/php-error.log');
error_reporting(E_ALL);`,
        },
        copyText:
          'PHP Step 7 — Error Logging: ലൈവ് സൈറ്റിൽ display_errors=0 ഉം log_errors=1 ഉം സെറ്റ് ചെയ്ത് പിശകുകൾ പ്രൈവറ്റ് ലോഗ് ഫയലിൽ മാത്രം സൂക്ഷിക്കുക.',
      },
    ],
    checklist: [
      'ലോക്കൽ PHP സെർവർ (PHP 8.2+) പരിശോധിച്ചു',
      'എല്ലാ DB query-കളിലും PDO Prepared Statements ഉപയോഗിച്ചു',
      'htmlspecialchars() ഉം CSRF token പരിശോധനയും ചേർത്തു',
      '.env ഫയൽ .gitignore-ൽ ഉൾപ്പെടുത്തി',
      'Production-ൽ display_errors=0 ഉം log_errors=1 ഉം സജ്ജമാക്കി',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    chapterId: 'ai-studio-netlify',
    stack: 'AI Studio + GitHub + Netlify',
    malayalamSubtitle: 'വേഗത്തിലുള്ള AI-സഹായ ഫ്രണ്ട്‌എൻഡ് ഫ്ലോ',
    setupSpeed: 'വളരെ വേഗം (10–20 മിനിറ്റ്)',
    hostingType: 'സ്റ്റാറ്റിക് / CDN (Netlify)',
    bestFor: 'പോർട്ട്‌ഫോളിയോ, ലാൻഡിംഗ് പേജ്, React/Vite ആപ്പുകൾ, പ്രോട്ടോടൈപ്പുകൾ',
    mainWatchOut: 'മെനു പേരുകൾ മാറാം; API കീകൾ ക്ലയന്റ് കോഡിൽ ഇടരുത്; വ്യക്തിഗത repo-കൾ മാറ്റിനിർത്തുക.',
  },
  {
    chapterId: 'wordpress',
    stack: 'WordPress',
    malayalamSubtitle: 'CMS & കണ്ടന്റ് വെബ്‌സൈറ്റ്',
    setupSpeed: 'വേഗം (30–60 മിനിറ്റ്)',
    hostingType: 'മാനേജ്ഡ് WP / PHP+MySQL ഹോസ്റ്റിംഗ്',
    bestFor: 'ബ്ലോഗുകൾ, ബിസിനസ് വെബ്‌സൈറ്റുകൾ, വാർത്താ പോർട്ടലുകൾ, കണ്ടന്റ് ടീമുകൾ',
    mainWatchOut: 'അപ്‌ഡേറ്റ് ചെയ്യാത്ത പ്ലഗിന്നുകളും തീമുകളും സുരക്ഷാ ഭീഷണിയാകും; പതിവ് ബാക്കപ്പ് നിർബന്ധം.',
  },
  {
    chapterId: 'sb',
    stack: 'SB (Spring Boot)',
    malayalamSubtitle: 'Java എന്റർപ്രൈസ് API & SB Admin',
    setupSpeed: 'മിതമായത് (ചില മണിക്കൂറുകൾ)',
    hostingType: 'Java കണ്ടെയ്നർ / Cloud / VPS (Render, Railway, Cloud Run)',
    bestFor: 'വലിയ REST API-കൾ, അഡ്മിൻ സിസ്റ്റങ്ങൾ, സുരക്ഷിത ബിസിനസ് ബാക്ക്‌എൻഡുകൾ',
    mainWatchOut: 'ഫ്രണ്ട്‌എൻഡിൽ (Netlify) നിന്ന് വേർതിരിച്ച് ഹോസ്റ്റ് ചെയ്യണം; CORS, Port, RAM ക്രമീകരണങ്ങൾ ശ്രദ്ധിക്കുക.',
  },
  {
    chapterId: 'php',
    stack: 'PHP',
    malayalamSubtitle: 'കോർ സെർവർ-സൈഡ് സ്ക്രിപ്റ്റിംഗ്',
    setupSpeed: 'വേഗം (20–45 മിനിറ്റ്)',
    hostingType: 'ഷെയർഡ് ഹോസ്റ്റിംഗ് (cPanel) / VPS',
    bestFor: 'ഫോമുകളുള്ള സൈറ്റുകൾ, ലളിതമായ CRUD ആപ്പുകൾ, ബജറ്റ് ഹോസ്റ്റിംഗ് പ്രോജക്റ്റുകൾ',
    mainWatchOut: 'SQL Injection, XSS, CSRF സുരക്ഷയ്ക്കായി PDO, htmlspecialchars, CSRF token എന്നിവ നിർബന്ധമാണ്.',
  },
];

export const INITIAL_LEARNING_NOTES: LearningNote[] = [
  {
    id: 'seed-egi-workflow',
    title: 'EGI പ്രായോഗിക ഫ്ലോ — എന്റെ പ്രധാന കുറിപ്പ്',
    chapterId: 'ai-studio-netlify',
    content: USER_QUICK_NOTES_TEXT,
    createdAt: '2026-12-30T05:00:00.000Z',
    updatedAt: '2026-12-30T05:00:00.000Z',
  },
];

export const CHAPTER_FILTER_LABELS: Record<ChapterId | 'general', string> = {
  general: 'പൊതുവായവ (General)',
  'ai-studio-netlify': 'AI Studio → Netlify',
  wordpress: 'WordPress',
  sb: 'SB (Spring Boot)',
  php: 'PHP',
};
