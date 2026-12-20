/**
 * Answer bank for NIKS AI.
 *
 * Each entry pairs the questions people actually ask with a written answer, so
 * replies come straight from Nekshan's real record — nothing is generated, so
 * nothing can be hallucinated. The matcher's only job is to work out WHICH
 * entry a question is asking for.
 *
 * `ask`      — phrasings used to match the question (semantic + keyword).
 * `keys`     — distinctive tokens for lexical matching. Devanagari spellings of
 *              English words (एक्सपीरियंस, कांटेक्ट, प्रोजेक्ट …) do NOT belong
 *              here: useSemanticBot transliterates them to their Latin form
 *              before matching, so one Latin key covers both scripts.
 * `requires` — optional; the entry only fires when one of these is named
 *              outright, for product names that double as ordinary words.
 * `en` / `hi` — the answer in each language.
 *
 * Where the portfolio genuinely doesn't say (education, team headcount,
 * salary), there's an entry that says so plainly and points at his email.
 * That's deliberate: a named gap beats a generic "I don't know".
 *
 * IMPORTANT: mirrors the copy rendered by the site's sections. If you edit
 * content in src/components/{about,experience,work,portfolio,services,contact},
 * update the matching entry here too.
 */

export const KNOWLEDGE = [
  /* ---------------- Background ---------------- */
  {
    id: 'intro',
    ask: [
      'who is nekshan kumar',
      'tell me about nekshan',
      'give me a short introduction',
      'what does he do',
      'who am i talking about',
    ],
    keys: ['nekshan', 'kumar', 'who', 'introduction', 'intro', 'about', 'himself', 'bio', 'profile', 'niks'],
    en: `**Nekshan Kumar** is a Frontend Engineer with **3+ years** of experience architecting and shipping scalable, high-performance web applications across the **pharmaceutical, HR and fintech** domains.\n\nHe's currently **Frontend Engineer / Team Lead at Wealthmax Financial Advisory**, where he drives frontend architecture, mentors developers, and owns delivery of complex multi-tenant SaaS products.\n\n**3+ years · 3 companies · 11+ projects shipped.**`,
    hi: `**नेक्शन कुमार** एक Frontend Engineer हैं, जिनके पास **3+ साल** का अनुभव है — scalable, high-performance web applications बनाने का, वो भी **pharmaceutical, HR और fintech** domains में।\n\nअभी वे **Wealthmax Financial Advisory** में **Frontend Engineer / Team Lead** हैं, जहाँ वे frontend architecture संभालते हैं, developers को mentor करते हैं, और multi-tenant SaaS products की delivery की ज़िम्मेदारी लेते हैं।\n\n**3+ साल · 3 कंपनियाँ · 11+ projects।**`,
  },
  {
    id: 'current-role',
    ask: [
      'where does he work now',
      'what is his current job',
      'current company and role',
      'is he working somewhere right now',
      'what is his designation',
    ],
    keys: ['current', 'currently', 'now', 'present', 'designation', 'position', 'title', 'abhi'],
    requires: ['current', 'currently', 'now', 'present', 'designation', 'position', 'title', 'role', 'abhi'],
    en: `He's **Frontend Engineer / Team Lead at Wealthmax Financial Advisory** (Nov 2025 – Present).\n\nThere he:\n- Leads the frontend team, driving architecture decisions and code quality across projects\n- Revamped the Wealthmax marketing website in Angular\n- Built the Amply Finance site in Next.js for mutual funds, loans and insurance\n- Is building a multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) and an AI-powered HRMS`,
    hi: `वे अभी **Wealthmax Financial Advisory** में **Frontend Engineer / Team Lead** हैं (Nov 2025 – Present)।\n\nवहाँ वे:\n- Frontend team lead करते हैं, architecture और code quality के फ़ैसले लेते हैं\n- Wealthmax की marketing website Angular में revamp की\n- Amply Finance site Next.js में बनाई (mutual funds, loans, insurance)\n- Multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) और AI-powered HRMS बना रहे हैं`,
  },
  {
    id: 'companies',
    ask: [
      'which companies has he worked at',
      'list his employers',
      'where has he worked before',
      'what is his work history',
      'how many companies',
    ],
    keys: ['companies', 'company', 'employer', 'employers', 'worked', 'workplace', 'organisation', 'organization', 'firm', 'history', 'kaam', 'naukri'],
    en: `Three companies over 3+ years:\n\n**Wealthmax Financial Advisory** — Frontend Engineer / Team Lead · Nov 2025 – Present\n**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\n**PharmIT Services** — Frontend Developer · Dec 2022 – Jun 2023`,
    hi: `3+ साल में तीन कंपनियाँ:\n\n**Wealthmax Financial Advisory** — Frontend Engineer / Team Lead · Nov 2025 – Present\n**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\n**PharmIT Services** — Frontend Developer · Dec 2022 – Jun 2023`,
  },
  {
    id: 'experience-years',
    ask: [
      'how many years of experience does he have',
      'how much experience',
      'how long has he been in the industry',
      'how senior is he',
      'total years in the industry',
    ],
    keys: ['years', 'year', 'experience', 'experienced', 'long', 'senior', 'seniority', 'total', 'saal', 'anubhav', 'अनुभव', 'साल', 'वर्ष', 'तजुर्बा'],
    en: `**3+ years** of professional frontend experience, from December 2022 to now.\n\nIt breaks down as:\n- **Wealthmax Financial Advisory** — Nov 2025 → present (Team Lead)\n- **People Central Pvt Ltd** — Jun 2023 → Nov 2025\n- **PharmIT Services** — Dec 2022 → Jun 2023\n\nIn that time: **3 companies, 11+ projects shipped**, and a step up into a lead role.`,
    hi: `**3+ साल** का professional frontend अनुभव — दिसंबर 2022 से अब तक।\n\nविस्तार से:\n- **Wealthmax Financial Advisory** — Nov 2025 → अब तक (Team Lead)\n- **People Central Pvt Ltd** — Jun 2023 → Nov 2025\n- **PharmIT Services** — Dec 2022 → Jun 2023\n\nइस दौरान: **3 कंपनियाँ, 11+ projects**, और Team Lead तक की तरक़्क़ी।`,
  },
  {
    id: 'walkthrough',
    ask: [
      'walk me through his experience',
      'walk me through his career',
      'take me through his background',
      'give me the full picture',
      'summarise his career so far',
      'tell me his whole story',
    ],
    keys: ['walkthrough', 'career', 'journey', 'story', 'overview', 'summary', 'summarise', 'summarize', 'full', 'picture', 'path', 'background', 'safar'],
    en: `Here's the arc, oldest first:\n\n**1 · PharmIT Services** — Frontend Developer · Dec 2022 – Jun 2023\nStarted in pharma. Built a microservices-based SaaS platform for pharmaceutical field operations, plus an ERP in React tracking medical reps, visits and product demos with reporting.\n\n**2 · People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\nThe big build-out: **5 SaaS products** across HR, hiring, expense, chatbot and logistics. This is where the AI work started — resume parsing, JD generation, expense-fraud checks — along with a no-code chatbot builder and an end-to-end AI hiring platform.\n\n**3 · Wealthmax Financial Advisory** — Frontend Engineer / **Team Lead** · Nov 2025 – Present\nMoved into fintech and into leading. Owns frontend architecture and code quality, revamped the corporate site in Angular, built Amply Finance in Next.js, and is building a multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) and an AI-powered HRMS.\n\nAsk me about any one of those and I'll go deeper.`,
    hi: `पूरा सफ़र, शुरुआत से:\n\n**1 · PharmIT Services** — Frontend Developer · Dec 2022 – Jun 2023\nशुरुआत pharma से। Pharmaceutical field operations के लिए microservices-based SaaS platform बनाया, और React में एक ERP — medical reps, visits और product demos की tracking व reporting के साथ।\n\n**2 · People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\nसबसे ज़्यादा काम यहीं: **5 SaaS products** — HR, hiring, expense, chatbot और logistics में। AI का काम यहीं से शुरू हुआ — resume parsing, JD generation, expense-fraud checks — साथ में no-code chatbot builder और पूरा AI hiring platform।\n\n**3 · Wealthmax Financial Advisory** — Frontend Engineer / **Team Lead** · Nov 2025 – Present\nFintech में, और leadership में। Frontend architecture और code quality की ज़िम्मेदारी, corporate site Angular में revamp, Amply Finance Next.js में, और अभी multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) व AI-powered HRMS।\n\nइनमें से किसी के बारे में भी पूछिए, मैं और विस्तार से बताऊँगा।`,
  },
  {
    id: 'domains',
    ask: [
      'which industries has he worked in',
      'what domains does he know',
      'what kind of products has he built',
      'has he worked in fintech',
    ],
    keys: ['industry', 'industries', 'domain', 'domains', 'sector', 'fintech', 'pharmaceutical', 'pharma', 'finance', 'healthcare', 'logistics', 'kshetra'],
    en: `Three domains, one per employer:\n\n- **Pharmaceutical** — field operations and medical-rep ERP at PharmIT Services\n- **HR & hiring** — ATS, HRMS, expense and chatbot products at People Central\n- **Fintech** — mortgage & protection advisory, mutual funds, loans and insurance at Wealthmax\n\nAlongside those he's touched **logistics** (NG Terminal, shipment and cargo management).`,
    hi: `तीन domains, हर कंपनी का एक:\n\n- **Pharmaceutical** — PharmIT Services में field operations और medical-rep ERP\n- **HR और hiring** — People Central में ATS, HRMS, expense और chatbot products\n- **Fintech** — Wealthmax में mortgage व protection advisory, mutual funds, loans, insurance\n\nइनके अलावा **logistics** भी — NG Terminal, shipment और cargo management।`,
  },
  {
    id: 'leadership',
    ask: [
      'does he have leadership experience',
      'has he led a team',
      'is he a team lead',
      'does he mentor people',
      'can he manage developers',
    ],
    keys: ['lead', 'leader', 'leadership', 'led', 'leading', 'mentor', 'mentoring', 'manage', 'manager', 'management', 'juniors', 'netritva'],
    en: `Yes. He's **Team Lead** at Wealthmax Financial Advisory, where he:\n\n- Leads the frontend team\n- Drives architecture decisions and code quality across projects\n- Mentors developers\n\nAcross earlier roles he also led **cross-functional teams**, translating business requirements into reliable, maintainable products.\n\nThe portfolio doesn't state a headcount — ask him directly if the exact team size matters.`,
    hi: `हाँ। वे Wealthmax Financial Advisory में **Team Lead** हैं, जहाँ वे:\n\n- Frontend team lead करते हैं\n- Architecture और code quality के फ़ैसले लेते हैं\n- Developers को mentor करते हैं\n\nपिछली roles में भी उन्होंने **cross-functional teams** lead की हैं — business requirements को भरोसेमंद, maintainable products में बदला है।\n\nTeam का exact size portfolio पर नहीं लिखा — वो जानना हो तो सीधे उनसे पूछिए।`,
  },
  {
    id: 'team-size',
    ask: [
      'how many people has he led',
      'what is the team size he has led',
      'how big was his team',
      'how many developers report to him',
      'how many engineers in his team',
    ],
    keys: ['teamsize', 'headcount', 'size', 'many', 'people', 'members', 'reportees', 'reports', 'strength', 'log'],
    requires: ['team', 'people', 'headcount', 'members', 'developers', 'engineers', 'reportees', 'reports', 'teamsize'],
    en: `Straight answer: **the portfolio doesn't give a headcount**, and I won't invent one.\n\nWhat it does state is the scope of the role — at **Wealthmax Financial Advisory** he leads the frontend team, owns architecture decisions and code quality across projects, and mentors developers. Earlier he led **cross-functional teams** turning business requirements into shipped products.\n\nFor the actual number, he'll tell you himself: **nekshan.kumar7@gmail.com**`,
    hi: `सीधी बात: **porthfolio पर team का size नहीं लिखा**, और मैं अंदाज़ा नहीं लगाऊँगा।\n\nजो लिखा है वो role का दायरा है — **Wealthmax Financial Advisory** में वे frontend team lead करते हैं, architecture और code quality की ज़िम्मेदारी लेते हैं, और developers को mentor करते हैं। उससे पहले **cross-functional teams** lead की हैं।\n\nसही संख्या के लिए वे ख़ुद बताएँगे: **nekshan.kumar7@gmail.com**`,
  },
  {
    id: 'strengths',
    ask: [
      'why should we pick him',
      'what are his strengths',
      'what makes him a good engineer',
      'what is he best at',
      'what is special about him',
    ],
    keys: ['strength', 'strengths', 'best', 'special', 'standout', 'strong', 'khoobi'],
    requires: ['strength', 'strengths', 'best', 'special', 'standout', 'strong', 'khoobi', 'why'],
    en: `Five things the record actually shows:\n\n1. **Range across frameworks** — production work in React.js, Next.js *and* Angular, not just one\n2. **Architecture, not just screens** — multi-tenant SaaS, Nx monorepos, microservices, SSR/SSG\n3. **AI shipped in production** — resume parsing, fraud detection, automated interviews, no-code bot flows\n4. **Leads as well as builds** — Team Lead owning code quality and mentoring, while still shipping\n5. **Breadth of domain** — pharma, HR, fintech and logistics in three years\n\n**11+ projects across 3 companies** in 3+ years is a fast cadence for a frontend engineer.`,
    hi: `पाँच बातें जो record से साफ़ दिखती हैं:\n\n1. **कई frameworks पर पकड़** — React.js, Next.js *और* Angular, तीनों में production काम\n2. **सिर्फ़ screens नहीं, architecture** — multi-tenant SaaS, Nx monorepos, microservices, SSR/SSG\n3. **AI production में** — resume parsing, fraud detection, automated interviews, no-code bot flows\n4. **बनाते भी हैं, lead भी करते हैं** — Team Lead के तौर पर code quality और mentoring, साथ में shipping\n5. **Domains की चौड़ाई** — तीन साल में pharma, HR, fintech और logistics\n\n3+ साल में **3 कंपनियाँ और 11+ projects** — एक frontend engineer के लिए तेज़ रफ़्तार है।`,
  },

  /* ---------------- Per-company detail ---------------- */
  {
    id: 'co-wealthmax',
    ask: [
      'what does he do at wealthmax',
      'tell me about his work at wealthmax',
      'what has he built at wealthmax financial advisory',
      'what is he building at wealthmax',
    ],
    keys: ['wealthmax', 'wealth', 'advisory', 'financial'],
    en: `**Wealthmax Financial Advisory** — Frontend Engineer / **Team Lead** · Nov 2025 – Present. Fintech.\n\nFour projects there:\n\n- **Protection & Mortgage CRM** *(current)* — multi-tenant SaaS, Angular 21 + Nx monorepo, three role-based apps behind one Express SSR process\n- **AI-Powered HRMS** *(current)* — React, AI-driven attendance engine, shift scheduling, leave workflows\n- **Amply Finance** — Next.js SSR/SSG site for mutual funds, loans and insurance\n- **Wealthmax Website Revamp** — corporate site rebuilt ground-up in Angular\n\nAlongside the builds he leads the frontend team and owns architecture and code quality.`,
    hi: `**Wealthmax Financial Advisory** — Frontend Engineer / **Team Lead** · Nov 2025 – Present। Fintech।\n\nवहाँ चार projects:\n\n- **Protection & Mortgage CRM** *(चालू)* — multi-tenant SaaS, Angular 21 + Nx monorepo, एक Express SSR process के पीछे तीन role-based apps\n- **AI-Powered HRMS** *(चालू)* — React, AI-driven attendance engine, shift scheduling, leave workflows\n- **Amply Finance** — mutual funds, loans और insurance के लिए Next.js SSR/SSG site\n- **Wealthmax Website Revamp** — corporate site पूरी तरह नए सिरे से Angular में\n\nसाथ ही वे frontend team lead करते हैं और architecture व code quality देखते हैं।`,
  },
  {
    id: 'co-people-central',
    ask: [
      'what did he do at people central',
      'tell me about people central',
      'what did he build at people central pvt ltd',
    ],
    keys: ['people', 'central', 'peoplecentral', 'pvt'],
    en: `**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025. His longest stint, and the broadest.\n\nHe delivered **5 SaaS products** across HR, hiring, expense, chatbot and logistics:\n\n- **Hire Central** — AI-powered applicant tracking system\n- **Reme** — AI expense & reimbursement platform (Next.js)\n- **Abby Bot** — no-code conversational-AI builder\n- **NG Terminal** — shipment & cargo management\n- **HRMS** — core people operations\n\nThis is where the AI work began: resume parsing, JD generation and automated expense-fraud checks. Mostly React.js, with Next.js for Reme.`,
    hi: `**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025। सबसे लंबा और सबसे विविध दौर।\n\nउन्होंने **5 SaaS products** दिए — HR, hiring, expense, chatbot और logistics में:\n\n- **Hire Central** — AI-powered applicant tracking system\n- **Reme** — AI expense व reimbursement platform (Next.js)\n- **Abby Bot** — no-code conversational-AI builder\n- **NG Terminal** — shipment व cargo management\n- **HRMS** — core people operations\n\nAI का काम यहीं से शुरू हुआ: resume parsing, JD generation और automated expense-fraud checks। ज़्यादातर React.js, Reme के लिए Next.js।`,
  },
  {
    id: 'co-pharmit',
    ask: [
      'what did he do at pharmit',
      'tell me about pharmit services',
      'what was his first job',
    ],
    keys: ['pharmit', 'pharma', 'pharmaceutical', 'first'],
    en: `**PharmIT Services** — Frontend Developer · Dec 2022 – Jun 2023. His first role.\n\nTwo projects:\n\n- **Field Force** — a microservices-based SaaS platform for pharmaceutical field operations, handling doctor-to-employee assignment, leave and attendance at scale\n- **MR ERP System** — a React ERP tracking medical representatives: doctor visits, products mapped per visit, demo start times and durations, surfaced through analytical reports`,
    hi: `**PharmIT Services** — Frontend Developer · Dec 2022 – Jun 2023। उनकी पहली नौकरी।\n\nदो projects:\n\n- **Field Force** — pharmaceutical field operations के लिए microservices-based SaaS platform; doctor-to-employee assignment, leave और attendance, बड़े पैमाने पर\n- **MR ERP System** — React ERP जो medical representatives को track करता है: doctor visits, हर visit के products, demo का समय और अवधि — सब analytical reports में`,
  },

  /* ---------------- Skills & technology ---------------- */
  {
    id: 'skills',
    ask: [
      'what are his skills',
      'what is his tech stack',
      'which technologies does he know',
      'what frameworks does he use',
      'what is he proficient in',
    ],
    keys: ['skill', 'skills', 'stack', 'technology', 'technologies', 'tech', 'framework', 'frameworks', 'tools', 'proficient', 'proficiency', 'languages', 'know', 'kaushal'],
    en: `**Frontend Development — 10 tracked skills**\n\n*Experienced:*\n- **HTML**, **CSS**, **JavaScript**\n- **React.js**, **Next.js**, **Angular**\n- **Bootstrap**, **Tailwind**\n\n*Intermediate:*\n- **Semantic UI**, **jQuery**\n\nBeyond the list, his production work covers **Nx monorepos, SSR/SSG, RxJS, SignalR/WebSockets, microservices, REST APIs** and **multi-tenant SaaS architecture**.`,
    hi: `**Frontend Development — 10 skills**\n\n*Experienced:*\n- **HTML**, **CSS**, **JavaScript**\n- **React.js**, **Next.js**, **Angular**\n- **Bootstrap**, **Tailwind**\n\n*Intermediate:*\n- **Semantic UI**, **jQuery**\n\nलिस्ट के अलावा, production काम में: **Nx monorepos, SSR/SSG, RxJS, SignalR/WebSockets, microservices, REST APIs** और **multi-tenant SaaS architecture**।`,
  },
  {
    id: 'skill-react',
    ask: [
      'how good is he at react',
      'does he know react',
      'what has he built in react js',
    ],
    keys: ['react', 'reactjs'],
    requires: ['react', 'reactjs'],
    en: `**React.js — Experienced**, and his most-used framework.\n\nBuilt in React: **AI-Powered HRMS**, **Hire Central** (AI applicant tracking), **Abby Bot** (no-code bot builder), **NG Terminal** (shipment & cargo), **HRMS**, **Field Force** (microservices SaaS) and the **MR ERP System** — seven of the eleven.\n\nHis React work leans on modular component architectures, role-based hierarchies with granular permissions, and REST plus real-time data.`,
    hi: `**React.js — Experienced**, और यही उनका सबसे ज़्यादा इस्तेमाल किया framework है।\n\nReact में बने: **AI-Powered HRMS**, **Hire Central** (AI applicant tracking), **Abby Bot** (no-code bot builder), **NG Terminal** (shipment व cargo), **HRMS**, **Field Force** (microservices SaaS) और **MR ERP System** — ग्यारह में से सात।\n\nउनका React काम modular component architecture, granular permissions वाली role-based hierarchy, और REST व real-time data पर टिका है।`,
  },
  {
    id: 'skill-nextjs',
    ask: [
      'does he know next js',
      'what has he built in nextjs',
      'does he do server side rendering',
    ],
    keys: ['next', 'nextjs', 'ssr', 'ssg', 'rendering'],
    requires: ['next', 'nextjs', 'ssr', 'ssg'],
    en: `**Next.js — Experienced.** Two production builds:\n\n- **Amply Finance** — server-rendered marketing and product site for mutual funds, loans and insurance, using SSR/SSG for SEO and fast first paint\n- **Reme** — AI-assisted expense and reimbursement platform\n\nHe also runs **Express SSR** on the Angular CRM, pairing server rendering on entry/login routes with client rendering for authenticated dashboards.`,
    hi: `**Next.js — Experienced।** दो production builds:\n\n- **Amply Finance** — mutual funds, loans और insurance के लिए server-rendered site; SEO और तेज़ first paint के लिए SSR/SSG\n- **Reme** — AI-assisted expense व reimbursement platform\n\nAngular CRM पर वे **Express SSR** भी चलाते हैं — entry/login routes पर server rendering और authenticated dashboards पर client rendering।`,
  },
  {
    id: 'skill-angular',
    ask: [
      'does he know angular',
      'what has he built in angular',
      'how much angular experience',
    ],
    keys: ['angular', 'rxjs', 'nx', 'monorepo'],
    requires: ['angular', 'rxjs', 'nx', 'monorepo'],
    en: `**Angular — Experienced**, and what he works in day to day at Wealthmax.\n\n- **Protection & Mortgage CRM** — Angular 21 in an Nx monorepo: three role-based apps (Client Portal, Adviser CRM, Superadmin) sharing auth, domain and UI libraries behind one Express SSR process with Host-header routing, RxJS-driven state, a SignalR notification hub\n- **Wealthmax Website Revamp** — the corporate site rebuilt ground-up in Angular`,
    hi: `**Angular — Experienced**, और Wealthmax में रोज़ का काम यही है।\n\n- **Protection & Mortgage CRM** — Nx monorepo में Angular 21: तीन role-based apps (Client Portal, Adviser CRM, Superadmin) जो auth, domain और UI libraries साझा करती हैं, एक ही Express SSR process के पीछे Host-header routing के साथ; RxJS state, SignalR notification hub\n- **Wealthmax Website Revamp** — corporate site पूरी तरह नए सिरे से Angular में`,
  },
  {
    id: 'skill-styling',
    ask: [
      'does he know tailwind',
      'what css frameworks does he use',
      'does he write css',
    ],
    keys: ['css', 'html', 'tailwind', 'bootstrap', 'semantic', 'jquery', 'styling', 'responsive', 'accessible', 'accessibility'],
    requires: ['css', 'html', 'tailwind', 'bootstrap', 'semantic', 'jquery', 'styling', 'responsive', 'accessibility'],
    en: `Styling and markup — **HTML, CSS, Bootstrap and Tailwind all at Experienced level**; **Semantic UI** and **jQuery** at Intermediate.\n\nIn practice that shows up as responsive, **accessible**, performance-optimised interfaces built mobile-first and tested across every device size, with reusable UI primitives rather than one-off styles.`,
    hi: `Styling और markup — **HTML, CSS, Bootstrap और Tailwind — चारों Experienced level पर**; **Semantic UI** और **jQuery** Intermediate।\n\nव्यवहार में इसका मतलब: responsive, **accessible**, performance-optimised interfaces — mobile-first बने और हर device size पर टेस्ट किए, और एक-एक करके styles लिखने की जगह reusable UI primitives।`,
  },
  {
    id: 'ai-work',
    ask: [
      'has he worked with ai',
      'what ai features has he built',
      'does he have ai experience',
      'tell me about his ai projects',
    ],
    keys: ['ai', 'artificial', 'intelligence', 'ml', 'automation', 'automated', 'parsing', 'fraud', 'chatbot', 'bot', 'llm'],
    en: `AI is a real thread through his work, not a label:\n\n- **Resume parsing** — extracting structured candidate data from CVs (Hire Central)\n- **AI-generated job descriptions**, matched against parsed resumes for best-fit scoring\n- **Automated bot interviews**, powered by the Abby Bot engine\n- **Expense-fraud detection** — an AI validation pipeline classifying each receipt as legitimate or potentially fraudulent (Reme)\n- **No-code conversational-AI builder** — a visual node-based canvas for composing bot flows (Abby Bot)\n- **AI-driven attendance engine** in the Wealthmax HRMS\n\nHe lists **AI Integration & Automation** as one of his three services.`,
    hi: `AI उनके काम में एक असली धारा है, सिर्फ़ label नहीं:\n\n- **Resume parsing** — CVs से structured candidate data निकालना (Hire Central)\n- **AI-generated job descriptions**, जो parsed resumes से मिलाकर best-fit scoring देती हैं\n- **Automated bot interviews**, Abby Bot engine से\n- **Expense-fraud detection** — AI validation pipeline जो हर receipt को सही या संदिग्ध बताती है (Reme)\n- **No-code conversational-AI builder** — bot flows बनाने के लिए visual node-based canvas (Abby Bot)\n- Wealthmax HRMS में **AI-driven attendance engine**\n\n**AI Integration & Automation** उनकी तीन services में से एक है।`,
  },
  {
    id: 'saas-architecture',
    ask: [
      'does he know multi tenant architecture',
      'has he built microservices',
      'does he understand saas architecture',
      'what about monorepos',
    ],
    keys: ['multi', 'tenant', 'multitenant', 'microservices', 'architecture', 'monorepo', 'scalable', 'saas', 'hierarchy'],
    en: `Yes — it's core to his work:\n\n- **Multi-tenant SaaS** — the Protection & Mortgage CRM serves three role-based apps from one Nx monorepo with Host-header routing\n- **Microservices** — Field Force at PharmIT consumed independently deployable backend services\n- **SSR/SSG** — Express SSR for the CRM, Next.js SSR/SSG for Reme and Amply Finance\n- **Real-time** — a SignalR notification hub with REST fallback\n- **Role-based access** — configurable org hierarchies with granular permissions across HRMS, Hire Central and Reme`,
    hi: `हाँ, यही उनके काम का core है:\n\n- **Multi-tenant SaaS** — Protection & Mortgage CRM में एक Nx monorepo से तीन role-based apps, Host-header routing के साथ\n- **Microservices** — PharmIT का Field Force independently deployable services use करता था\n- **SSR/SSG** — CRM के लिए Express SSR, Reme और Amply Finance के लिए Next.js\n- **Real-time** — SignalR notification hub, REST fallback के साथ\n- **Role-based access** — HRMS, Hire Central और Reme में configurable org hierarchy और granular permissions`,
  },
  {
    id: 'react-vs-angular',
    ask: [
      'does he prefer react or angular',
      'react vs angular',
      'which framework is he strongest in',
    ],
    keys: ['versus', 'prefer', 'preference', 'compare', 'comparison', 'stronger', 'strongest', 'better'],
    requires: ['react', 'angular', 'versus', 'prefer', 'compare', 'framework'],
    en: `Both at **Experienced** level — he's not a one-framework engineer.\n\n- **React.js** carries the most volume: seven of the eleven projects, across HR, hiring, chatbot, logistics and pharma\n- **Angular** is his current day-to-day: Angular 21 + Nx on the multi-tenant CRM, plus the Wealthmax site revamp\n- **Next.js** sits alongside for server-rendered work (Amply Finance, Reme)\n\nThe portfolio doesn't state a personal preference — worth asking him.`,
    hi: `दोनों **Experienced** level पर — वे किसी एक framework तक सीमित नहीं हैं।\n\n- **React.js** में सबसे ज़्यादा काम: ग्यारह में से सात projects — HR, hiring, chatbot, logistics और pharma में\n- **Angular** अभी रोज़ का काम: multi-tenant CRM पर Angular 21 + Nx, और Wealthmax site revamp\n- **Next.js** server-rendered काम के लिए (Amply Finance, Reme)\n\nनिजी पसंद portfolio पर नहीं लिखी — ये उनसे पूछने लायक़ सवाल है।`,
  },

  /* ---------------- Projects ---------------- */
  {
    id: 'projects-list',
    ask: [
      'what projects has he worked on',
      'list all his projects',
      'how many projects has he built',
      'show me his portfolio',
      'what has he shipped',
    ],
    keys: ['project', 'projects', 'portfolio', 'built', 'shipped', 'delivered', 'work', 'apps', 'products', 'kitne'],
    en: `**11+ projects across 3 companies.**\n\n*Wealthmax Financial Advisory*\n1. **Protection & Mortgage CRM** — Angular 21, Nx, SSR, SignalR *(current)*\n2. **AI-Powered HRMS** — React.js, AI *(current)*\n3. **Amply Finance** — Next.js, SSR\n4. **Wealthmax Website Revamp** — Angular\n\n*People Central Pvt Ltd*\n5. **Hire Central** — React.js, AI\n6. **Reme** — Next.js, AI\n7. **Abby Bot** — React.js\n8. **NG Terminal** — React.js\n9. **HRMS** — React.js\n\n*PharmIT Services*\n10. **Field Force** — React.js, Microservices\n11. **MR ERP System** — React.js\n\nName any one and I'll go into detail.`,
    hi: `**3 कंपनियों में 11+ projects।**\n\n*Wealthmax Financial Advisory*\n1. **Protection & Mortgage CRM** — Angular 21, Nx, SSR, SignalR *(चालू)*\n2. **AI-Powered HRMS** — React.js, AI *(चालू)*\n3. **Amply Finance** — Next.js, SSR\n4. **Wealthmax Website Revamp** — Angular\n\n*People Central Pvt Ltd*\n5. **Hire Central** — React.js, AI\n6. **Reme** — Next.js, AI\n7. **Abby Bot** — React.js\n8. **NG Terminal** — React.js\n9. **HRMS** — React.js\n\n*PharmIT Services*\n10. **Field Force** — React.js, Microservices\n11. **MR ERP System** — React.js\n\nकिसी का भी नाम लीजिए, मैं विस्तार से बताऊँगा।`,
  },
  {
    id: 'current-projects',
    ask: [
      'what is he working on right now',
      'what are his current projects',
      'what is he building at the moment',
    ],
    keys: ['ongoing', 'building', 'moment', 'live'],
    requires: ['current', 'currently', 'now', 'ongoing', 'moment', 'building', 'abhi'],
    en: `Two builds are marked **Current**, both at Wealthmax:\n\n- **Protection & Mortgage CRM** — a multi-tenant SaaS platform digitising the end-to-end mortgage & protection advisory workflow. Angular 21 + Nx monorepo, three role-based apps, Express SSR, SignalR.\n- **AI-Powered HRMS** — an HR platform in React built around an AI-driven attendance engine, with configurable shift scheduling, break tracking, leave workflows and attendance regularization.`,
    hi: `दो builds **Current** हैं, दोनों Wealthmax में:\n\n- **Protection & Mortgage CRM** — multi-tenant SaaS platform जो mortgage व protection advisory का पूरा workflow digital करता है। Angular 21 + Nx monorepo, तीन role-based apps, Express SSR, SignalR।\n- **AI-Powered HRMS** — React में HR platform, AI-driven attendance engine के साथ; configurable shift scheduling, break tracking, leave workflows और attendance regularization।`,
  },
  {
    id: 'proj-crm',
    ask: [
      'tell me about the protection and mortgage crm',
      'what is the crm project',
      'explain the mortgage crm',
    ],
    keys: ['crm', 'mortgage', 'protection', 'adviser', 'advisor', 'superadmin', 'client', 'portal'],
    requires: ['crm', 'mortgage', 'protection', 'adviser', 'superadmin'],
    en: `**Protection & Mortgage CRM** — Angular 21 · Nx · SSR · SignalR *(current)*\n\nA multi-tenant SaaS platform digitising the end-to-end mortgage & protection advisory workflow.\n\n- One **Angular 21 + Nx monorepo** hosting **three role-based apps** — Client Portal, Adviser CRM, Superadmin — sharing auth, domain and UI libraries\n- All three run behind **one Express SSR process** using **Host-header routing**\n- Server rendering on entry/login routes, client rendering for authenticated dashboards\n- **RxJS**-driven state and a **SignalR** notification hub with REST fallback\n- Reusable component system: CKEditor rich-text, PDF.js preview, postcode lookup\n- Shipped through an **Azure DevOps** CI pipeline behind **nginx** and **PM2**`,
    hi: `**Protection & Mortgage CRM** — Angular 21 · Nx · SSR · SignalR *(चालू)*\n\nMulti-tenant SaaS platform जो mortgage व protection advisory का पूरा workflow digital करता है।\n\n- एक **Angular 21 + Nx monorepo** में **तीन role-based apps** — Client Portal, Adviser CRM, Superadmin — जो auth, domain और UI libraries साझा करती हैं\n- तीनों **एक ही Express SSR process** के पीछे, **Host-header routing** से\n- Entry/login routes पर server rendering, authenticated dashboards पर client rendering\n- **RxJS** आधारित state और **SignalR** notification hub, REST fallback के साथ\n- Reusable component system: CKEditor rich-text, PDF.js preview, postcode lookup\n- **Azure DevOps** CI pipeline से deploy, **nginx** और **PM2** के पीछे`,
  },
  {
    id: 'proj-hrms-ai',
    ask: [
      'what is the ai powered hrms',
      'tell me about the hrms with ai',
      'explain the attendance system',
    ],
    keys: ['hrms', 'attendance', 'shift', 'leave', 'break', 'regularization', 'roster'],
    requires: ['hrms', 'attendance', 'shift', 'leave', 'break', 'regularization'],
    en: `**AI-Powered HRMS** — React.js · AI *(current, at Wealthmax)*\n\nAn HR management platform built around an **AI-driven attendance engine**.\n\n- Configurable **shift scheduling**\n- Independent **break tracking**\n- **Leave workflows** and **attendance regularization**\n- Enforced through a **role-based organizational hierarchy** with granular permissions\n- Modular component architecture keeping attendance and approval views in sync\n\n(There's also a separate, earlier **HRMS** at People Central covering core people operations — ask about that one if you meant it.)`,
    hi: `**AI-Powered HRMS** — React.js · AI *(चालू, Wealthmax में)*\n\nHR management platform, जिसके केंद्र में **AI-driven attendance engine** है।\n\n- Configurable **shift scheduling**\n- अलग से **break tracking**\n- **Leave workflows** और **attendance regularization**\n- सब कुछ **role-based organizational hierarchy** और granular permissions के तहत\n- Modular component architecture, जिससे attendance और approval views हमेशा sync में रहते हैं\n\n(People Central में एक अलग, पुराना **HRMS** भी है जो core people operations पर है — वो पूछना हो तो बताइए।)`,
  },
  {
    id: 'proj-amply',
    ask: [
      'what is amply finance',
      'tell me about the amply project',
    ],
    keys: ['amply', 'mutual', 'funds', 'loans', 'insurance'],
    requires: ['amply', 'mutual', 'funds', 'insurance'],
    en: `**Amply Finance** — Next.js · SSR *(Wealthmax)*\n\nA server-rendered marketing and product site for **mutual funds, loans and insurance**.\n\n- **Next.js SSR/SSG** for SEO and fast first paint\n- Modular, fully responsive component architecture\n- Optimised asset delivery`,
    hi: `**Amply Finance** — Next.js · SSR *(Wealthmax)*\n\n**Mutual funds, loans और insurance** के लिए server-rendered marketing व product site।\n\n- SEO और तेज़ first paint के लिए **Next.js SSR/SSG**\n- Modular, पूरी तरह responsive component architecture\n- Optimised asset delivery`,
  },
  {
    id: 'proj-site-revamp',
    ask: [
      'what is the website revamp',
      'did he rebuild the corporate site',
    ],
    keys: ['revamp', 'rebuild', 'website', 'site', 'corporate', 'marketing', 'legacy'],
    requires: ['revamp', 'rebuild', 'website', 'site', 'corporate', 'marketing'],
    en: `**Wealthmax Website Revamp** — Angular\n\nA ground-up rebuild of the corporate Wealthmax website, replacing the legacy site with:\n\n- A modular, component-driven architecture\n- Reusable UI primitives\n- A responsive, performance-tuned layout`,
    hi: `**Wealthmax Website Revamp** — Angular\n\nCorporate Wealthmax website को पूरी तरह नए सिरे से बनाया, पुरानी site की जगह:\n\n- Modular, component-driven architecture\n- Reusable UI primitives\n- Responsive, performance-tuned layout`,
  },
  {
    id: 'proj-hire-central',
    ask: [
      'what is hire central',
      'tell me about the applicant tracking system',
      'explain the ats project',
    ],
    keys: ['hire', 'central', 'ats', 'applicant', 'tracking', 'recruit', 'recruitment', 'candidate', 'interview'],
    requires: ['central', 'ats', 'applicant', 'tracking', 'candidate', 'recruitment'],
    en: `**Hire Central** — React.js · AI *(People Central)*\n\nAn AI-powered **applicant tracking system** covering the full hiring lifecycle.\n\n- **Resume parsing** to extract structured candidate data\n- **AI-generated job descriptions**, matched against parsed resumes for best-fit scoring\n- **API-driven interview-question generation**\n- **Automated bot interviews**, powered by the Abby Bot engine\n- Governed by a configurable role and user hierarchy`,
    hi: `**Hire Central** — React.js · AI *(People Central)*\n\nAI-powered **applicant tracking system**, जो पूरी hiring lifecycle संभालता है।\n\n- **Resume parsing** — structured candidate data निकालने के लिए\n- **AI-generated job descriptions**, जो parsed resumes से मिलाकर best-fit scoring देती हैं\n- **API-driven interview-question generation**\n- **Automated bot interviews**, Abby Bot engine से\n- सब कुछ configurable role और user hierarchy के तहत`,
  },
  {
    id: 'proj-reme',
    ask: [
      'what is reme',
      'tell me about the expense platform',
      'explain the reimbursement project',
    ],
    keys: ['reme', 'expense', 'reimbursement', 'receipt', 'receipts', 'claim', 'claims', 'whatsapp'],
    requires: ['reme', 'expense', 'reimbursement', 'receipt', 'claim'],
    en: `**Reme** — Next.js · AI *(People Central)*\n\nAn AI-assisted **expense and reimbursement** platform.\n\n- Ingests receipts via **image upload or WhatsApp**\n- Runs them through an **AI validation pipeline** that classifies each claim as legitimate or potentially fraudulent\n- Routes approvals through a configurable **multi-level organizational hierarchy**`,
    hi: `**Reme** — Next.js · AI *(People Central)*\n\nAI-assisted **expense व reimbursement** platform।\n\n- Receipts लेता है **image upload या WhatsApp** से\n- उन्हें **AI validation pipeline** से गुज़ारता है, जो हर claim को सही या संदिग्ध बताती है\n- Approvals configurable **multi-level organizational hierarchy** से होकर जाती हैं`,
  },
  {
    id: 'proj-abby',
    ask: [
      'what is abby bot',
      'tell me about the no code chatbot builder',
      'explain the node based bot canvas',
    ],
    keys: ['abby', 'nocode', 'node', 'canvas', 'flows', 'flow', 'visual', 'builder', 'conversational'],
    requires: ['abby', 'nocode', 'canvas', 'builder', 'conversational', 'chatbot'],
    en: `**Abby Bot** — React.js *(People Central)*\n\nA **no-code conversational-AI builder**.\n\n- A visual, **node-based canvas** where users compose bot flows by connecting nodes — no development required\n- The same engine powers the **automated interviews inside Hire Central**`,
    hi: `**Abby Bot** — React.js *(People Central)*\n\nएक **no-code conversational-AI builder**।\n\n- Visual, **node-based canvas** जहाँ users nodes जोड़कर bot flows बनाते हैं — coding की ज़रूरत नहीं\n- यही engine **Hire Central के automated interviews** भी चलाता है`,
  },
  {
    id: 'proj-ng-terminal',
    ask: [
      'what is ng terminal',
      'tell me about the shipment management project',
      'did he work on logistics',
    ],
    keys: ['terminal', 'shipment', 'cargo', 'logistics', 'freight', 'tracking'],
    requires: ['terminal', 'shipment', 'cargo', 'logistics', 'freight'],
    en: `**NG Terminal** — React.js *(People Central)*\n\nA **shipment and cargo management system** for terminal operations.\n\n- Tracking, coordination and status management across the logistics workflow\n- Delivered through data-rich dashboards and reporting`,
    hi: `**NG Terminal** — React.js *(People Central)*\n\nTerminal operations के लिए **shipment व cargo management system**।\n\n- पूरे logistics workflow में tracking, coordination और status management\n- Data-rich dashboards और reporting के ज़रिए`,
  },
  {
    id: 'proj-hrms-pc',
    ask: [
      'what is the hrms at people central',
      'tell me about the hr management system',
      'what about employee records and leave',
    ],
    keys: ['employee', 'records', 'payroll', 'organizational', 'structure'],
    requires: ['employee', 'records', 'structure', 'payroll'],
    en: `**HRMS** — React.js *(People Central)*\n\nA React-based HR management system covering core people operations:\n\n- Employee records\n- Attendance\n- Leave management\n- Organizational structure\n\nDelivered through a modular, responsive component architecture.\n\n(Not to be confused with the newer **AI-Powered HRMS** at Wealthmax, which is built around an AI attendance engine.)`,
    hi: `**HRMS** — React.js *(People Central)*\n\nReact आधारित HR management system, core people operations के लिए:\n\n- Employee records\n- Attendance\n- Leave management\n- Organizational structure\n\nModular, responsive component architecture के साथ।\n\n(Wealthmax वाले नए **AI-Powered HRMS** से अलग है, जो AI attendance engine पर बना है।)`,
  },
  {
    id: 'proj-field-force',
    ask: [
      'what is field force',
      'tell me about the pharmaceutical field operations platform',
    ],
    keys: ['field', 'force', 'fieldforce', 'doctor', 'doctors', 'assignment'],
    requires: ['field', 'force', 'fieldforce', 'doctor'],
    en: `**Field Force** — React.js · Microservices *(PharmIT Services)*\n\nA **microservices-based SaaS platform** for pharmaceutical field operations.\n\n- Doctor-to-employee assignment\n- Leave and attendance at scale\n- A React frontend consuming **independently deployable backend services**`,
    hi: `**Field Force** — React.js · Microservices *(PharmIT Services)*\n\nPharmaceutical field operations के लिए **microservices-based SaaS platform**।\n\n- Doctor-to-employee assignment\n- बड़े पैमाने पर leave और attendance\n- React frontend जो **independently deployable backend services** इस्तेमाल करता है`,
  },
  {
    id: 'proj-mr-erp',
    ask: [
      'what is the mr erp system',
      'tell me about the medical representative tracking',
      'what erp has he built',
    ],
    keys: ['erp', 'medical', 'representative', 'representatives', 'visits', 'demo', 'demos', 'reports'],
    requires: ['erp', 'medical', 'representative', 'visits', 'demo'],
    en: `**MR ERP System** — React.js *(PharmIT Services)*\n\nA React ERP for **medical-representative field tracking**.\n\n- Scheduling doctor visits\n- Mapping products to each visit\n- Capturing demo start times and durations\n- Surfaced through **analytical reports** giving management full visibility into field performance`,
    hi: `**MR ERP System** — React.js *(PharmIT Services)*\n\n**Medical-representative field tracking** के लिए React ERP।\n\n- Doctor visits की scheduling\n- हर visit के साथ products की mapping\n- Demo का शुरू होने का समय और अवधि दर्ज करना\n- **Analytical reports** के ज़रिए management को field performance की पूरी तस्वीर`,
  },

  /* ---------------- Services, contact, reach ---------------- */
  {
    id: 'services',
    ask: [
      'what services does he offer',
      'what can he be hired for',
      'what kind of work does he take on',
      'what does he help clients with',
    ],
    keys: ['service', 'services', 'offer', 'offers', 'offering', 'consult', 'consulting', 'freelance', 'engagement', 'seva'],
    en: `Three areas:\n\n**1 · Frontend Engineering**\nProduction-grade apps in React.js, Next.js and Angular · modular component architectures that stay maintainable · responsive, accessible, performance-optimised interfaces · REST APIs and real-time data via SignalR/WebSockets.\n\n**2 · SaaS Product Development**\nMulti-tenant platforms with role-based access and org hierarchies · microservices and Nx monorepo foundations · SSR/SSG for first paint and SEO · complex business workflows turned into end-to-end products.\n\n**3 · AI Integration & Automation**\nResume parsing, document validation and fraud detection · no-code node-based tools and automated bot workflows · automating manual processes to cut overhead and human error · connecting AI services into existing products.`,
    hi: `तीन क्षेत्र:\n\n**1 · Frontend Engineering**\nReact.js, Next.js और Angular में production-grade apps · modular component architecture जो बढ़ने पर भी maintainable रहे · responsive, accessible, performance-optimised interfaces · REST APIs और SignalR/WebSockets से real-time data।\n\n**2 · SaaS Product Development**\nRole-based access और org hierarchy वाले multi-tenant platforms · microservices और Nx monorepo की नींव · पहले paint और SEO के लिए SSR/SSG · जटिल business workflows को पूरे product में बदलना।\n\n**3 · AI Integration & Automation**\nResume parsing, document validation और fraud detection · no-code node-based tools और automated bot workflows · manual processes को automate करके overhead व ग़लतियाँ कम करना · AI services को मौजूदा products से जोड़ना।`,
  },
  {
    id: 'contact',
    ask: [
      'how do i contact him',
      'what is his email address',
      'how can i reach him',
      'what is his phone number',
      'can i message him on whatsapp',
      'how to get in touch',
    ],
    keys: ['contact', 'reach', 'email', 'mail', 'gmail', 'phone', 'number', 'mobile', 'whatsapp', 'touch', 'message', 'call', 'connect', 'sampark', 'baat'],
    en: `Three ways, all on this page:\n\n- **Email** — [nekshan.kumar7@gmail.com](mailto:nekshan.kumar7@gmail.com)\n- **WhatsApp** — [+91 60050 86942](https://api.whatsapp.com/send?phone=+916005086942)\n- **Instagram** — [@niks_rajput_7](https://www.instagram.com/niks_rajput_7/)\n\nThere's also a **contact form** in the Contact section below — it emails him directly.\n\nEmail is the most reliable for anything professional.`,
    hi: `तीन तरीक़े, तीनों इसी page पर:\n\n- **Email** — [nekshan.kumar7@gmail.com](mailto:nekshan.kumar7@gmail.com)\n- **WhatsApp** — [+91 60050 86942](https://api.whatsapp.com/send?phone=+916005086942)\n- **Instagram** — [@niks_rajput_7](https://www.instagram.com/niks_rajput_7/)\n\nनीचे **Contact** section में एक form भी है — वो सीधे उन्हें email भेजता है।\n\nकिसी professional बात के लिए email सबसे भरोसेमंद है।`,
  },
  {
    id: 'socials',
    ask: [
      'what is his linkedin',
      'does he have a github',
      'share his social profiles',
      'where can i follow him',
    ],
    keys: ['linkedin', 'github', 'instagram', 'social', 'socials', 'profile', 'profiles', 'follow', 'handle'],
    requires: ['linkedin', 'github', 'instagram', 'social', 'socials', 'follow', 'handle', 'profile', 'profiles'],
    en: `- **LinkedIn** — [nekshan-kumar](https://www.linkedin.com/in/nekshan-kumar-33b61614a)\n- **GitHub** — [NekshanKumar](https://github.com/NekshanKumar)\n- **Instagram** — [@niks_rajput_7](https://www.instagram.com/niks_rajput_7/)\n\nAll three are linked from the header and footer of this site.`,
    hi: `- **LinkedIn** — [nekshan-kumar](https://www.linkedin.com/in/nekshan-kumar-33b61614a)\n- **GitHub** — [NekshanKumar](https://github.com/NekshanKumar)\n- **Instagram** — [@niks_rajput_7](https://www.instagram.com/niks_rajput_7/)\n\nतीनों links इस site के header और footer में भी हैं।`,
  },
  {
    id: 'resume',
    ask: [
      'can i see his resume',
      'where is his cv',
      'can i download his resume',
    ],
    keys: ['resume', 'cv', 'curriculum', 'vitae', 'download', 'pdf', 'biodata'],
    requires: ['resume', 'cv', 'curriculum', 'download', 'biodata', 'pdf'],
    en: `Yes — there's a **Download CV** button at the top of this page, next to "Let's Talk". It downloads his resume as a PDF.\n\nIf you'd rather have it emailed, ask him at **nekshan.kumar7@gmail.com**.`,
    hi: `हाँ — इस page के ऊपर **Download CV** button है, "Let's Talk" के बग़ल में। उससे उनका resume PDF में download हो जाता है।\n\nEmail पर चाहिए तो **nekshan.kumar7@gmail.com** पर माँग लीजिए।`,
  },

  /* ---------------- Named gaps: on the site, this isn't stated ---------------- */
  {
    id: 'gap-education',
    ask: [
      'where did he study',
      'what is his educational background',
      'which college did he go to',
      'what degree does he have',
    ],
    keys: ['education', 'educational', 'study', 'studied', 'college', 'university', 'degree', 'graduation', 'graduate', 'btech', 'bca', 'mca', 'school', 'qualification', 'padhai', 'shiksha'],
    requires: ['education', 'educational', 'study', 'studied', 'college', 'university', 'degree', 'graduation', 'graduate', 'btech', 'bca', 'mca', 'school', 'qualification', 'padhai', 'shiksha'],
    en: `**His education isn't listed on this portfolio** — the site covers his professional record only, so I have nothing to quote and won't guess.\n\nHis **resume** may well have it: there's a Download CV button at the top of this page. Otherwise he'll tell you directly at **nekshan.kumar7@gmail.com**.`,
    hi: `**उनकी पढ़ाई इस portfolio पर नहीं दी गई** — site सिर्फ़ professional record दिखाती है, इसलिए मेरे पास बताने को कुछ नहीं है और मैं अंदाज़ा नहीं लगाऊँगा।\n\nउनके **resume** में शायद हो — इस page के ऊपर Download CV button है। या फिर वे ख़ुद बता देंगे: **nekshan.kumar7@gmail.com**।`,
  },
  {
    id: 'gap-location',
    ask: [
      'where is he based',
      'which city does he live in',
      'is he open to relocation',
      'does he work remotely',
    ],
    keys: ['location', 'based', 'city', 'live', 'lives', 'country', 'relocate', 'relocation', 'remote', 'remotely', 'onsite', 'hybrid', 'shehar', 'jagah'],
    requires: ['location', 'based', 'city', 'live', 'lives', 'country', 'relocate', 'relocation', 'remote', 'remotely', 'onsite', 'hybrid', 'shehar'],
    en: `**His location isn't stated on this portfolio**, so I'd only be guessing.\n\nThe one signal on the site is an Indian phone number (+91) on the WhatsApp contact — which is not the same as knowing where he's based or what he'd consider.\n\nWorth asking him outright: **nekshan.kumar7@gmail.com**`,
    hi: `**उनकी location इस portfolio पर नहीं लिखी**, तो मैं सिर्फ़ अंदाज़ा ही लगाऊँगा।\n\nSite पर एक ही संकेत है — WhatsApp contact पर भारतीय नंबर (+91)। लेकिन इससे ये तय नहीं होता कि वे कहाँ रहते हैं या किस तरह काम करना चाहेंगे।\n\nये सीधे उनसे पूछना बेहतर है: **nekshan.kumar7@gmail.com**`,
  },
  {
    id: 'gap-terms',
    ask: [
      'what is his expected salary',
      'what is his notice period',
      'what are his rates',
      'how much does he charge',
    ],
    keys: ['salary', 'ctc', 'compensation', 'pay', 'package', 'rate', 'rates', 'charge', 'cost', 'notice', 'period', 'availability', 'joining', 'budget', 'paisa', 'vetan'],
    requires: ['salary', 'ctc', 'compensation', 'pay', 'package', 'rate', 'rates', 'charge', 'cost', 'notice', 'joining', 'budget', 'paisa', 'vetan'],
    en: `**Commercial terms aren't on this portfolio** — no salary expectation, no notice period, no rates. I won't put numbers in his mouth.\n\nThose are a direct conversation: **nekshan.kumar7@gmail.com**, or the contact form below.\n\nWhat I can tell you is that the site header reads **available for work**.`,
    hi: `**Salary, notice period या rates — इनमें से कुछ भी इस portfolio पर नहीं है।** मैं उनकी तरफ़ से कोई आँकड़ा नहीं बताऊँगा।\n\nये सीधी बातचीत का मामला है: **nekshan.kumar7@gmail.com**, या नीचे दिया contact form।\n\nइतना ज़रूर बता सकता हूँ कि site के header पर **available for work** लिखा है।`,
  },
]

/* ---- Small talk ----------------------------------------------------------
 * Register note: NIKS AI speaks the way a senior colleague of Nekshan's would
 * on his behalf — composed, specific, and moving the conversation forward.
 * No exclamation-mark cheer, no "I'm just an AI" hedging, no filler.
 * -------------------------------------------------------------------------- */

export const SMALLTALK = [
  {
    id: 'bot-identity',
    ask: [
      'who are you',
      'what are you',
      'are you a real person',
      'are you an ai or a human',
      'what is your name',
    ],
    keys: ['who', 'are', 'you', 'your', 'yourself', 'bot', 'robot', 'human', 'real', 'name', 'niks', 'tum'],
    en: `I'm **NIKS AI** — the assistant that speaks for Nekshan Kumar's portfolio.\n\nI'm not Nekshan himself. What I can do is give you his record accurately: the roles he's held, the stack he builds in, and the products he's shipped. Everything I say is drawn from this site, so you can quote it.`,
    hi: `मैं **NIKS AI** हूँ — नेक्शन कुमार के portfolio की तरफ़ से बात करने वाला assistant।\n\nमैं ख़ुद नेक्शन नहीं हूँ। मेरा काम है उनका record सही-सही आपके सामने रखना: उनकी roles, उनका stack, और वे products जो उन्होंने ship किए हैं। जो भी बताता हूँ, इसी site से आता है — आप उसे भरोसे से इस्तेमाल कर सकते हैं।`,
  },
  {
    id: 'how-are-you',
    ask: ['how are you', 'how is it going', 'whats up', 'how do you do'],
    keys: ['how', 'are', 'you', 'fine', 'going', 'doing', 'kaise', 'haal'],
    en: `I'm well, thank you — and ready when you are.\n\nMost people start with Nekshan's experience, his technical stack, or a particular project. Any of those works.`,
    hi: `मैं ठीक हूँ, शुक्रिया — और आपके लिए तैयार हूँ।\n\nज़्यादातर लोग नेक्शन के अनुभव, उनके stack, या किसी एक project से शुरू करते हैं। आप इनमें से कुछ भी पूछ सकते हैं।`,
  },
  {
    id: 'hear-check',
    ask: [
      'can you hear me',
      'can you listen to me',
      'are you listening',
      'are you there',
      'is this working',
      'testing',
    ],
    keys: ['hear', 'listen', 'listening', 'there', 'working', 'test', 'testing', 'audio', 'mic', 'sunai'],
    en: `Yes — coming through clearly. Go ahead whenever you're ready.`,
    hi: `जी हाँ — आपकी आवाज़ साफ़ आ रही है। जब चाहें, पूछ लीजिए।`,
  },
  {
    id: 'capabilities',
    ask: [
      'what can you do',
      'what can i ask you',
      'help me',
      'what do you know',
      'how does this work',
    ],
    keys: ['can', 'do', 'you', 'help', 'capabilities', 'ask', 'know', 'options', 'madad'],
    en: `I can walk you through Nekshan's professional record:\n\n- **Background** — who he is and how much experience he carries\n- **Career walkthrough** — the full arc, company by company\n- **Companies** — Wealthmax, People Central, PharmIT\n- **Technical stack** — React, Next.js, Angular and what sits around them\n- **Projects** — any of the 11+, by name\n- **Services** he takes on, and **how to reach him**\n\nType or speak — and I'll follow you into Hindi if you'd prefer. Say **"clear chat"** any time to wipe the history.`,
    hi: `मैं आपको नेक्शन का पूरा professional record दिखा सकता हूँ:\n\n- **Background** — वे कौन हैं और कितने साल का अनुभव रखते हैं\n- **पूरा सफ़र** — कंपनी दर कंपनी\n- **कंपनियाँ** — Wealthmax, People Central, PharmIT\n- **Technical stack** — React, Next.js, Angular और उसके साथ का सब कुछ\n- **Projects** — 11+ में से किसी का भी नाम लेकर\n- **Services** जो वे लेते हैं, और **उन तक कैसे पहुँचें**\n\nTyping कीजिए या बोलिए — हिंदी में पूछेंगे तो हिंदी में जवाब मिलेगा। History मिटानी हो तो कभी भी कहिए **"chat clear karo"**।`,
  },
  {
    id: 'thanks',
    ask: ['thanks', 'thank you', 'thanks a lot', 'appreciate it', 'cool thanks'],
    keys: ['thanks', 'thank', 'thankyou', 'shukriya', 'dhanyavad'],
    en: `My pleasure. If there's anything further on Nekshan's work, I'm right here.`,
    hi: `खुशी हुई। नेक्शन के काम के बारे में और कुछ जानना हो, तो मैं यहीं हूँ।`,
  },
  {
    id: 'bye',
    ask: ['bye', 'goodbye', 'see you', 'thats all', 'that is all'],
    keys: ['bye', 'goodbye', 'later', 'alvida', 'namaskar'],
    en: `Thank you for your time.\n\nIf you'd like to take it further with Nekshan directly, he's at **nekshan.kumar7@gmail.com**.`,
    hi: `आपके समय के लिए धन्यवाद।\n\nआगे की बात सीधे नेक्शन से करनी हो, तो वे **nekshan.kumar7@gmail.com** पर उपलब्ध हैं।`,
  },
  {
    id: 'hire-interest',
    ask: [
      'is he available for work',
      'is he looking for a job',
      'can i hire him',
      'is he open to opportunities',
    ],
    keys: ['hire', 'available', 'hiring', 'job', 'opportunity', 'opening', 'vacancy', 'naukri'],
    en: `He is open to opportunities — the header on this site reads **available for work**.\n\nThe most direct route is email: **nekshan.kumar7@gmail.com**, or the contact form further down this page.\n\nOn notice period, compensation or location, I'd rather not speculate — those are worth raising with him directly.`,
    hi: `वे नए अवसरों के लिए खुले हैं — इस site के header पर **available for work** लिखा है।\n\nसबसे सीधा रास्ता email है: **nekshan.kumar7@gmail.com**, या इसी page पर नीचे दिया contact form।\n\nNotice period, compensation या location के बारे में मैं अंदाज़ा नहीं लगाऊँगा — ये बातें सीधे उनसे पूछना बेहतर है।`,
  },
]

/* ---- Spoken / typed commands --------------------------------------------
 * Matched before anything else, so "clear chat" wipes the history instead of
 * being answered as a question. Phrasings cover English, Hindi and Hinglish
 * because these arrive by voice as often as by keyboard.
 * -------------------------------------------------------------------------- */

export const COMMANDS = [
  {
    id: 'clear-history',
    phrases: [
      'clear chat', 'clear the chat', 'clear this chat', 'clear chats',
      'clear history', 'clear the history', 'clear chat history',
      'clear all', 'clear everything', 'clear conversation', 'clear conversations',
      'delete chat', 'delete the chat', 'delete history', 'delete chat history',
      'delete all chats', 'delete conversations', 'delete everything',
      'erase chat', 'erase history', 'erase everything',
      'reset chat', 'reset the chat', 'reset history', 'reset everything',
      'wipe chat', 'wipe history', 'wipe everything',
      'start over', 'start fresh', 'start again', 'forget everything',
      'chat clear karo', 'chat clear kar do', 'history clear karo',
      'sab clear karo', 'sab delete karo', 'sab mita do', 'chat mita do',
      'चैट क्लियर करो', 'चैट क्लियर कर दो', 'हिस्ट्री क्लियर करो',
      'सब मिटा दो', 'चैट मिटा दो', 'सब कुछ मिटा दो', 'हिस्ट्री डिलीट करो',
      'नई चैट शुरू करो', 'फिर से शुरू करो',
    ],
    done: {
      en: `Done — history cleared. We're starting fresh.\n\nAsk me anything about Nekshan's experience, stack or projects.`,
      hi: `हो गया — history साफ़ कर दी। हम नए सिरे से शुरू कर रहे हैं।\n\nनेक्शन के अनुभव, stack या projects के बारे में कुछ भी पूछिए।`,
    },
  },
]

export const FALLBACK = {
  en: `That's outside what I can speak to with any confidence, so I won't guess.\n\nWhat I do hold is this portfolio: Nekshan's roles, his technical stack, his project work, the services he takes on, and his contact details. Any of those, ask away.\n\nFor anything beyond that, he answers directly at **nekshan.kumar7@gmail.com**.`,
  hi: `इस बारे में मैं भरोसे से कुछ नहीं कह सकता, इसलिए अंदाज़ा नहीं लगाऊँगा।\n\nमेरे पास इस portfolio की जानकारी है: नेक्शन की roles, उनका technical stack, उनके projects, जो services वे लेते हैं, और उनका contact। इनमें से कुछ भी पूछिए।\n\nबाकी किसी भी बात के लिए वे ख़ुद **nekshan.kumar7@gmail.com** पर जवाब देते हैं।`,
}

/**
 * Used when a question is *nearly* a match — close enough to name a topic, not
 * close enough to answer outright. Better than a flat "I don't know" when
 * speech recognition has mangled the words.
 */
export const NEAR_MISS = {
  en: (topic) => `I didn't quite catch that, so I won't guess at an answer.\n\nIf you meant **${topic}**, say so and I'll give you the full picture. Otherwise, try naming a company, a project, or the part of his background you're after.`,
  hi: (topic) => `मैं ठीक से समझ नहीं पाया, इसलिए अंदाज़ा नहीं लगाऊँगा।\n\nअगर आपका मतलब **${topic}** से था, तो बता दीजिए — मैं पूरी जानकारी दूँगा। वरना किसी कंपनी, project, या उनके background के उस हिस्से का नाम लीजिए जो आप जानना चाहते हैं।`,
}

/** Human-readable topic labels, for NEAR_MISS prompts. */
export const TOPIC_LABELS = {
  en: {
    intro: 'who Nekshan is',
    'current-role': 'his current role',
    companies: 'the companies he has worked at',
    'experience-years': 'how much experience he has',
    walkthrough: 'a walkthrough of his career',
    domains: 'the industries he has worked in',
    leadership: 'his leadership experience',
    'team-size': 'the size of the team he leads',
    strengths: 'what he is strongest at',
    'co-wealthmax': 'his work at Wealthmax',
    'co-people-central': 'his work at People Central',
    'co-pharmit': 'his work at PharmIT',
    skills: 'his technical skills',
    'skill-react': 'his React work',
    'skill-nextjs': 'his Next.js work',
    'skill-angular': 'his Angular work',
    'skill-styling': 'his CSS and styling skills',
    'ai-work': 'his AI work',
    'saas-architecture': 'his SaaS architecture work',
    'react-vs-angular': 'React versus Angular',
    'projects-list': 'his full project list',
    'current-projects': 'what he is building right now',
    'proj-crm': 'the Protection & Mortgage CRM',
    'proj-hrms-ai': 'the AI-Powered HRMS',
    'proj-amply': 'Amply Finance',
    'proj-site-revamp': 'the Wealthmax website revamp',
    'proj-hire-central': 'Hire Central',
    'proj-reme': 'Reme',
    'proj-abby': 'Abby Bot',
    'proj-ng-terminal': 'NG Terminal',
    'proj-hrms-pc': 'the HRMS at People Central',
    'proj-field-force': 'Field Force',
    'proj-mr-erp': 'the MR ERP System',
    services: 'the services he offers',
    contact: 'how to contact him',
    socials: 'his social profiles',
    resume: 'his resume',
    'gap-education': 'his education',
    'gap-location': 'where he is based',
    'gap-terms': 'salary and notice period',
  },
  hi: {
    intro: 'नेक्शन कौन हैं',
    'current-role': 'उनकी मौजूदा role',
    companies: 'उन्होंने किन कंपनियों में काम किया',
    'experience-years': 'उनके पास कितना अनुभव है',
    walkthrough: 'उनके पूरे करियर का सफ़र',
    domains: 'किन industries में काम किया',
    leadership: 'उनका leadership अनुभव',
    'team-size': 'उनकी team का size',
    strengths: 'उनकी सबसे बड़ी ख़ूबियाँ',
    'co-wealthmax': 'Wealthmax में उनका काम',
    'co-people-central': 'People Central में उनका काम',
    'co-pharmit': 'PharmIT में उनका काम',
    skills: 'उनकी technical skills',
    'skill-react': 'उनका React काम',
    'skill-nextjs': 'उनका Next.js काम',
    'skill-angular': 'उनका Angular काम',
    'skill-styling': 'उनकी CSS और styling skills',
    'ai-work': 'उनका AI काम',
    'saas-architecture': 'उनका SaaS architecture काम',
    'react-vs-angular': 'React बनाम Angular',
    'projects-list': 'उनके सारे projects',
    'current-projects': 'वे अभी क्या बना रहे हैं',
    'proj-crm': 'Protection & Mortgage CRM',
    'proj-hrms-ai': 'AI-Powered HRMS',
    'proj-amply': 'Amply Finance',
    'proj-site-revamp': 'Wealthmax website revamp',
    'proj-hire-central': 'Hire Central',
    'proj-reme': 'Reme',
    'proj-abby': 'Abby Bot',
    'proj-ng-terminal': 'NG Terminal',
    'proj-hrms-pc': 'People Central का HRMS',
    'proj-field-force': 'Field Force',
    'proj-mr-erp': 'MR ERP System',
    services: 'वे कौन-सी services देते हैं',
    contact: 'उनसे संपर्क कैसे करें',
    socials: 'उनके social profiles',
    resume: 'उनका resume',
    'gap-education': 'उनकी पढ़ाई',
    'gap-location': 'वे कहाँ रहते हैं',
    'gap-terms': 'salary और notice period',
  },
}

export const GREETING = {
  en: `Hello — good to have you here.\n\nI'm **NIKS AI**, and I cover Nekshan Kumar's professional record: his experience, his technical stack and the products he's shipped. Where would you like to start?`,
  hi: `नमस्ते — आपका यहाँ आना अच्छा लगा।\n\nमैं **NIKS AI** हूँ, और मैं नेक्शन कुमार का professional record संभालता हूँ: उनका अनुभव, उनका technical stack, और वे products जो उन्होंने ship किए हैं। कहाँ से शुरू करें?`,
}
