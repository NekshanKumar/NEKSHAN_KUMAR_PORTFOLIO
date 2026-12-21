/**
 * Answer bank for NIKS AI.
 *
 * Each entry pairs the questions people actually ask with a written answer, so
 * replies come straight from Nekshan's real record — nothing is generated, so
 * nothing can be hallucinated. The matcher's only job is to work out WHICH
 * entry a question is asking for.
 *
 * `ask`      — phrasings used to match the question. The model trains on these too, so
 *              run `npm run train` after changing any.
 * `keys`     — distinctive tokens for lexical matching. Devanagari spellings of
 *              English words (एक्सपीरियंस, कांटेक्ट, प्रोजेक्ट …) do NOT belong
 *              here: normalize.js transliterates them to their Latin form
 *              before matching, so one Latin key covers both scripts.
 * `requires` — optional; the entry only fires when one of these is named
 *              outright, for product names that double as ordinary words.
 * `en` / `hi` — the answer in each language.
 *
 * Where the portfolio genuinely doesn't say (salary,
 * notice period), there's an entry that says so plainly and points at his email.
 * That's deliberate: a named gap beats a generic "I don't know".
 *
 * IMPORTANT: mirrors the copy rendered by the site's sections. If you edit
 * content in src/components/{about,experience,work,portfolio,services,contact},
 * update the matching entry here too.
 */

import { YEARS, TEAM_SIZE, PROJECT_COUNT, ROLE } from './career'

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
      'tell me about yourself',
      'introduce yourself',
    ],
    keys: ['nekshan', 'kumar', 'who', 'introduction', 'intro', 'about', 'himself', 'yourself', 'bio', 'profile', 'niks'],
    en: `I'm **Nekshan Kumar**, a ${ROLE} with **${YEARS} years** of experience architecting and shipping scalable, high-performance web applications across the **pharmaceutical, HR and fintech** domains.\n\nI'm currently **${ROLE} at Wealthmax Financial Advisory**, where I drive frontend architecture, mentor developers, and own delivery of complex multi-tenant SaaS products.\n\n**${YEARS} years · 3 companies · ${PROJECT_COUNT} projects shipped.**`,
    hi: `मैं **नेक्शन कुमार** हूँ, ${ROLE}। मेरे पास **${YEARS} साल** का अनुभव है — scalable, high-performance web applications बनाने का, वो भी **pharmaceutical, HR और fintech** domains में।\n\nअभी मैं **Wealthmax Financial Advisory** में **${ROLE}** हूँ, जहाँ मैं frontend architecture संभालता हूँ, developers को mentor करता हूँ, और multi-tenant SaaS products की delivery की ज़िम्मेदारी लेता हूँ।\n\n**${YEARS} साल · 3 कंपनियाँ · ${PROJECT_COUNT} projects।**`,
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
    en: `I'm **${ROLE} at Wealthmax Financial Advisory** (Nov 2025 – Present).\n\nHere I:\n- Lead the frontend team, driving architecture decisions and code quality across projects\n- Revamped the Wealthmax marketing website in Angular\n- Built the Amply Finance site in Next.js for mutual funds, loans and insurance\n- Am building a multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) and an AI-powered HRMS`,
    hi: `मैं अभी **Wealthmax Financial Advisory** में **${ROLE}** हूँ (Nov 2025 – Present)।\n\nयहाँ मैं:\n- Frontend team lead करता हूँ, architecture और code quality के फ़ैसले लेता हूँ\n- Wealthmax की marketing website Angular में revamp की\n- Amply Finance site Next.js में बनाई (mutual funds, loans, insurance)\n- Multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) और AI-powered HRMS बना रहा हूँ`,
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
    en: `Three companies over ${YEARS} years:\n\n**Wealthmax Financial Advisory** — ${ROLE} · Nov 2025 – Present\n**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\n**PharmIT Services** — Software Engineer · Dec 2022 – Jun 2023`,
    hi: `${YEARS} साल में तीन कंपनियाँ:\n\n**Wealthmax Financial Advisory** — ${ROLE} · Nov 2025 – Present\n**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\n**PharmIT Services** — Software Engineer · Dec 2022 – Jun 2023`,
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
    en: `**${YEARS} years** of professional frontend experience, from December 2022 to now.\n\nIt breaks down as:\n- **Wealthmax Financial Advisory** — Nov 2025 → present (Team Lead)\n- **People Central Pvt Ltd** — Jun 2023 → Nov 2025\n- **PharmIT Services** — Dec 2022 → Jun 2023\n\nIn that time: **3 companies, ${PROJECT_COUNT} projects shipped**, and a step up into a lead role.`,
    hi: `**${YEARS} साल** का professional frontend अनुभव — दिसंबर 2022 से अब तक।\n\nविस्तार से:\n- **Wealthmax Financial Advisory** — Nov 2025 → अब तक (Team Lead)\n- **People Central Pvt Ltd** — Jun 2023 → Nov 2025\n- **PharmIT Services** — Dec 2022 → Jun 2023\n\nइस दौरान: **3 कंपनियाँ, ${PROJECT_COUNT} projects**, और Team Lead तक की तरक़्क़ी।`,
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
    en: `Here's my journey, oldest first:\n\n**1 · PharmIT Services** — Software Engineer · Dec 2022 – Jun 2023\nI started in pharma. I built a microservices-based SaaS platform for pharmaceutical field operations, plus an ERP in React tracking medical reps, visits and product demos with reporting.\n\n**2 · People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\nMy biggest stretch: **5 SaaS products** across HR, hiring, expense, chatbot and logistics. This is where the AI work started — resume parsing, JD generation, expense-fraud checks — along with a no-code chatbot builder and an end-to-end AI hiring platform.\n\n**3 · Wealthmax Financial Advisory** — **${ROLE}** · Nov 2025 – Present\nI moved into fintech and into leading. I own frontend architecture and code quality, I revamped the corporate site in Angular, built Amply Finance in Next.js, and am building a multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) and an AI-powered HRMS.\n\nAsk me about any one of those and I'll go deeper.`,
    hi: `पूरा सफ़र, शुरुआत से:\n\n**1 · PharmIT Services** — Software Engineer · Dec 2022 – Jun 2023\nशुरुआत pharma से। Pharmaceutical field operations के लिए microservices-based SaaS platform बनाया, और React में एक ERP — medical reps, visits और product demos की tracking व reporting के साथ।\n\n**2 · People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025\nसबसे ज़्यादा काम यहीं: **5 SaaS products** — HR, hiring, expense, chatbot और logistics में। AI का काम यहीं से शुरू हुआ — resume parsing, JD generation, expense-fraud checks — साथ में no-code chatbot builder और पूरा AI hiring platform।\n\n**3 · Wealthmax Financial Advisory** — **${ROLE}** · Nov 2025 – Present\nFintech में, और leadership में। Frontend architecture और code quality की ज़िम्मेदारी, corporate site Angular में revamp, Amply Finance Next.js में, और अभी multi-tenant Protection & Mortgage CRM (Angular 21 + Nx) व AI-powered HRMS।\n\nइनमें से किसी के बारे में भी पूछिए, मैं और विस्तार से बताऊँगा।`,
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
    en: `Three domains, one per employer:\n\n- **Pharmaceutical** — field operations and medical-rep ERP at PharmIT Services\n- **HR & hiring** — ATS, HRMS, expense and chatbot products at People Central\n- **Fintech** — mortgage & protection advisory, mutual funds, loans and insurance at Wealthmax\n\nAlongside those I've touched **logistics** (NG Terminal, shipment and cargo management).`,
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
    en: `Yes. I'm **Team Lead** at Wealthmax Financial Advisory, where I:\n\n- Lead a team of ${TEAM_SIZE}\n- Drive architecture decisions and code quality across projects\n- Mentor developers\n\nAcross earlier roles I also led **cross-functional teams**, translating business requirements into reliable, maintainable products.`,
    hi: `हाँ। मैं Wealthmax Financial Advisory में **Team Lead** हूँ, जहाँ मैं:\n\n- ${TEAM_SIZE} लोगों की team lead करता हूँ\n- Architecture और code quality के फ़ैसले लेता हूँ\n- Developers को mentor करता हूँ\n\nपिछली roles में भी मैंने **cross-functional teams** lead की हैं — business requirements को भरोसेमंद, maintainable products में बदला है।`,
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
    en: `I lead a team of **${TEAM_SIZE}** at **Wealthmax Financial Advisory**, where I own the frontend architecture and code quality, and mentor developers.`,
    hi: `मैं **Wealthmax Financial Advisory** में **${TEAM_SIZE}** लोगों की team lead करता हूँ — frontend architecture, code quality और developers की mentoring मेरी ज़िम्मेदारी है।`,
  },
  {
    id: 'strengths',
    ask: [
      'why should we pick him',
      'why should we hire him',
      'what are his strengths',
      'what makes him a good engineer',
      'what is he best at',
      'what is special about him',
    ],
    keys: ['strength', 'strengths', 'best', 'special', 'standout', 'strong', 'khoobi', 'why', 'hire', 'different', 'unique'],
    requires: ['strength', 'strengths', 'best', 'special', 'standout', 'strong', 'khoobi', 'why', 'different', 'unique'],
    en: `Five things my work actually shows:\n\n1. **Range across frameworks** — production work in React.js, Next.js *and* Angular, not just one\n2. **Architecture, not just screens** — multi-tenant SaaS, Nx monorepos, microservices, SSR/SSG\n3. **AI shipped in production** — resume parsing, fraud detection, automated interviews, no-code bot flows\n4. **I lead as well as build** — a Team Lead owning code quality and mentoring, while still shipping\n5. **Breadth of domain** — pharma, HR, fintech and logistics\n\n**${PROJECT_COUNT} projects across 3 companies** in ${YEARS} years is a fast cadence for a frontend engineer.`,
    hi: `पाँच बातें जो मेरे काम से साफ़ दिखती हैं:\n\n1. **कई frameworks पर पकड़** — React.js, Next.js *और* Angular, तीनों में production काम\n2. **सिर्फ़ screens नहीं, architecture** — multi-tenant SaaS, Nx monorepos, microservices, SSR/SSG\n3. **AI production में** — resume parsing, fraud detection, automated interviews, no-code bot flows\n4. **बनाता भी हूँ, lead भी करता हूँ** — Team Lead के तौर पर code quality और mentoring, साथ में shipping\n5. **Domains की चौड़ाई** — pharma, HR, fintech और logistics\n\n${YEARS} साल में **3 कंपनियाँ और ${PROJECT_COUNT} projects** — एक frontend engineer के लिए तेज़ रफ़्तार है।`,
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
    en: `**Wealthmax Financial Advisory** — **${ROLE}** · Nov 2025 – Present. Fintech.\n\nMy four projects here:\n\n- **Protection & Mortgage CRM** *(current)* — multi-tenant SaaS, Angular 21 + Nx monorepo, three role-based apps behind one Express SSR process\n- **AI-Powered HRMS** *(current)* — React, AI-driven attendance engine, shift scheduling, leave workflows\n- **Amply Finance** — Next.js SSR/SSG site for mutual funds, loans and insurance\n- **Wealthmax Website Revamp** — corporate site rebuilt ground-up in Angular\n\nAlongside the builds I lead the frontend team and own architecture and code quality.`,
    hi: `**Wealthmax Financial Advisory** — **${ROLE}** · Nov 2025 – Present। Fintech।\n\nयहाँ मेरे चार projects:\n\n- **Protection & Mortgage CRM** *(चालू)* — multi-tenant SaaS, Angular 21 + Nx monorepo, एक Express SSR process के पीछे तीन role-based apps\n- **AI-Powered HRMS** *(चालू)* — React, AI-driven attendance engine, shift scheduling, leave workflows\n- **Amply Finance** — mutual funds, loans और insurance के लिए Next.js SSR/SSG site\n- **Wealthmax Website Revamp** — corporate site पूरी तरह नए सिरे से Angular में\n\nसाथ ही मैं frontend team lead करता हूँ और architecture व code quality देखता हूँ।`,
  },
  {
    id: 'co-people-central',
    ask: [
      'what did he do at people central',
      'tell me about people central',
      'what did he build at people central pvt ltd',
    ],
    keys: ['people', 'central', 'peoplecentral', 'pvt'],
    en: `**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025. My longest stint, and the broadest.\n\nI delivered **5 SaaS products** across HR, hiring, expense, chatbot and logistics:\n\n- **Hire Central** — AI-powered applicant tracking system\n- **Reme** — AI expense & reimbursement platform (Next.js)\n- **Abby Bot** — no-code conversational-AI builder\n- **NG Terminal** — shipment & cargo management\n- **HRMS** — core people operations\n\nI also built **JK CarMart** — a directory of car service providers with location search and feedback.\n\nThis is where my AI work began: resume parsing, JD generation and automated expense-fraud checks. Mostly React.js, with Next.js for Reme.`,
    hi: `**People Central Pvt Ltd** — Frontend Developer · Jun 2023 – Nov 2025। मेरा सबसे लंबा और सबसे विविध दौर।\n\nमैंने **5 SaaS products** दिए — HR, hiring, expense, chatbot और logistics में:\n\n- **Hire Central** — AI-powered applicant tracking system\n- **Reme** — AI expense व reimbursement platform (Next.js)\n- **Abby Bot** — no-code conversational-AI builder\n- **NG Terminal** — shipment व cargo management\n- **HRMS** — core people operations\n\nसाथ में **JK CarMart** — car service providers की directory, location search और feedback के साथ।\n\nमेरा AI का काम यहीं से शुरू हुआ: resume parsing, JD generation और automated expense-fraud checks। ज़्यादातर React.js, Reme के लिए Next.js।`,
  },
  {
    id: 'co-pharmit',
    ask: [
      'what did he do at pharmit',
      'tell me about pharmit services',
      'what was his first job',
    ],
    keys: ['pharmit', 'pharma', 'pharmaceutical', 'first'],
    en: `**PharmIT Services** — Software Engineer · Dec 2022 – Jun 2023. My first role.\n\nThree projects:\n\n- **Field Force** — a microservices-based SaaS platform for pharmaceutical field operations, handling doctor-to-employee assignment, leave and attendance at scale\n- **MR ERP System** — a React ERP tracking medical representatives: doctor visits, products mapped per visit, demo start times and durations, surfaced through analytical reports\n- **PharmIT EVA** — a sales tool for client visits, with digital presentations, YouTube video and location tracking`,
    hi: `**PharmIT Services** — Software Engineer · Dec 2022 – Jun 2023। मेरी पहली नौकरी।\n\nतीन projects:\n\n- **Field Force** — pharmaceutical field operations के लिए microservices-based SaaS platform; doctor-to-employee assignment, leave और attendance, बड़े पैमाने पर\n- **MR ERP System** — React ERP जो medical representatives को track करता है: doctor visits, हर visit के products, demo का समय और अवधि — सब analytical reports में\n- **PharmIT EVA** — client visits के लिए sales tool: digital presentations, YouTube video और location tracking`,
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
    en: `**Frontend**\n\n*I'm experienced in all of these:*\n- **React.js**, **Next.js**, **Angular**\n- **JavaScript**, **HTML**, **CSS**\n- **Tailwind CSS**, **Bootstrap**, **Semantic UI**, **jQuery**\n\nAround that I use **Node.js, Grails, REST APIs and microservices**, **Nx monorepos, SSR/SSG, RxJS and SignalR**, and ship with **Azure DevOps, nginx, PM2, Git and GitHub**.`,
    hi: `**Frontend**\n\n*इन सब में experienced हूँ:*\n- **React.js**, **Next.js**, **Angular**\n- **JavaScript**, **HTML**, **CSS**\n- **Tailwind CSS**, **Bootstrap**, **Semantic UI**, **jQuery**\n\nइनके अलावा: **Node.js, Grails, REST APIs, microservices**, **Nx monorepos, SSR/SSG, RxJS, SignalR**, और shipping के लिए **Azure DevOps, nginx, PM2, Git, GitHub**।`,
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
    en: `**React.js — Experienced**, and my most-used framework.\n\nBuilt in React: **AI-Powered HRMS**, **Hire Central** (AI applicant tracking), **Abby Bot** (no-code bot builder), **NG Terminal** (shipment & cargo), **HRMS**, **Field Force** (microservices SaaS) and the **MR ERP System** — seven of the ${PROJECT_COUNT}.\n\nMy React work leans on modular component architectures, role-based hierarchies with granular permissions, and REST plus real-time data.`,
    hi: `**React.js — Experienced**, और यही मेरा सबसे ज़्यादा इस्तेमाल किया हुआ framework है।\n\nReact में बने: **AI-Powered HRMS**, **Hire Central** (AI applicant tracking), **Abby Bot** (no-code bot builder), **NG Terminal** (shipment व cargo), **HRMS**, **Field Force** (microservices SaaS) और **MR ERP System** — ${PROJECT_COUNT} में से सात।\n\nमेरा React काम modular component architecture, granular permissions वाली role-based hierarchy, और REST व real-time data पर टिका है।`,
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
    en: `**Next.js — Experienced.** Two production builds:\n\n- **Amply Finance** — server-rendered marketing and product site for mutual funds, loans and insurance, using SSR/SSG for SEO and fast first paint\n- **Reme** — AI-assisted expense and reimbursement platform\n\nI also run **Express SSR** on the Angular CRM, pairing server rendering on entry/login routes with client rendering for authenticated dashboards.`,
    hi: `**Next.js — Experienced।** दो production builds:\n\n- **Amply Finance** — mutual funds, loans और insurance के लिए server-rendered site; SEO और तेज़ first paint के लिए SSR/SSG\n- **Reme** — AI-assisted expense व reimbursement platform\n\nAngular CRM पर मैं **Express SSR** भी चलाता हूँ — entry/login routes पर server rendering और authenticated dashboards पर client rendering।`,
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
    en: `**Angular — Experienced**, and what I work in day to day at Wealthmax.\n\n- **Protection & Mortgage CRM** — Angular 21 in an Nx monorepo: three role-based apps (Client Portal, Adviser CRM, Superadmin) sharing auth, domain and UI libraries behind one Express SSR process with Host-header routing, RxJS-driven state, a SignalR notification hub\n- **Wealthmax Website Revamp** — the corporate site rebuilt ground-up in Angular`,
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
    en: `Styling and markup — **HTML, CSS, Bootstrap, Tailwind, Semantic UI and jQuery, all at Experienced level**.\n\nIn practice that shows up as responsive, **accessible**, performance-optimised interfaces built mobile-first and tested across every device size, with reusable UI primitives rather than one-off styles.`,
    hi: `Styling और markup — **HTML, CSS, Bootstrap, Tailwind, Semantic UI और jQuery — सब Experienced level पर**।\n\nव्यवहार में इसका मतलब: responsive, **accessible**, performance-optimised interfaces — mobile-first बने और हर device size पर टेस्ट किए, और एक-एक करके styles लिखने की जगह reusable UI primitives।`,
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
    en: `AI is a real thread through my work, not a label:\n\n- **Resume parsing** — extracting structured candidate data from CVs (Hire Central)\n- **AI-generated job descriptions**, matched against parsed resumes for best-fit scoring\n- **Automated bot interviews**, powered by the Abby Bot engine\n- **Expense-fraud detection** — an AI validation pipeline classifying each receipt as legitimate or potentially fraudulent (Reme)\n- **No-code conversational-AI builder** — a visual node-based canvas for composing bot flows (Abby Bot)\n- **AI-driven attendance engine** in the Wealthmax HRMS\n\nI list **AI Integration & Automation** as one of my three services.`,
    hi: `AI मेरे काम में एक असली धारा है, सिर्फ़ label नहीं:\n\n- **Resume parsing** — CVs से structured candidate data निकालना (Hire Central)\n- **AI-generated job descriptions**, जो parsed resumes से मिलाकर best-fit scoring देती हैं\n- **Automated bot interviews**, Abby Bot engine से\n- **Expense-fraud detection** — AI validation pipeline जो हर receipt को सही या संदिग्ध बताती है (Reme)\n- **No-code conversational-AI builder** — bot flows बनाने के लिए visual node-based canvas (Abby Bot)\n- Wealthmax HRMS में **AI-driven attendance engine**\n\n**AI Integration & Automation** मेरी तीन services में से एक है।`,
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
    en: `Yes — it's core to my work:\n\n- **Multi-tenant SaaS** — the Protection & Mortgage CRM serves three role-based apps from one Nx monorepo with Host-header routing\n- **Microservices** — Field Force at PharmIT consumed independently deployable backend services\n- **SSR/SSG** — Express SSR for the CRM, Next.js SSR/SSG for Reme and Amply Finance\n- **Real-time** — a SignalR notification hub with REST fallback\n- **Role-based access** — configurable org hierarchies with granular permissions across HRMS, Hire Central and Reme`,
    hi: `हाँ, यही मेरे काम का core है:\n\n- **Multi-tenant SaaS** — Protection & Mortgage CRM में एक Nx monorepo से तीन role-based apps, Host-header routing के साथ\n- **Microservices** — PharmIT का Field Force independently deployable services use करता था\n- **SSR/SSG** — CRM के लिए Express SSR, Reme और Amply Finance के लिए Next.js\n- **Real-time** — SignalR notification hub, REST fallback के साथ\n- **Role-based access** — HRMS, Hire Central और Reme में configurable org hierarchy और granular permissions`,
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
    en: `Both at **Experienced** level — I'm not a one-framework engineer.\n\n- **React.js** carries the most volume: seven of the ${PROJECT_COUNT} projects, across HR, hiring, chatbot, logistics and pharma\n- **Angular** is my current day-to-day: Angular 21 + Nx on the multi-tenant CRM, plus the Wealthmax site revamp\n- **Next.js** sits alongside for server-rendered work (Amply Finance, Reme)\n\nI haven't written a personal favourite on this site. Ask me directly at **nekshan.kumar7@gmail.com**.`,
    hi: `दोनों **Experienced** level पर — मैं किसी एक framework तक सीमित नहीं हूँ।\n\n- **React.js** में सबसे ज़्यादा काम: ${PROJECT_COUNT} में से सात projects — HR, hiring, chatbot, logistics और pharma में\n- **Angular** अभी रोज़ का काम: multi-tenant CRM पर Angular 21 + Nx, और Wealthmax site revamp\n- **Next.js** server-rendered काम के लिए (Amply Finance, Reme)\n\nअपनी निजी पसंद मैंने इस site पर नहीं लिखी — सीधे मुझसे पूछिए: **nekshan.kumar7@gmail.com**`,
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
    en: `I've worked on **${PROJECT_COUNT} projects across 3 companies.**\n\n*Wealthmax Financial Advisory*\n1. **Protection & Mortgage CRM** — Angular 21, Nx, SSR, SignalR *(current)*\n2. **AI-Powered HRMS** — React.js, AI *(current)*\n3. **Amply Finance** — Next.js, SSR\n4. **Wealthmax Website Revamp** — Angular\n\n*People Central Pvt Ltd*\n5. **Hire Central** — React.js, AI\n6. **Reme** — Next.js, AI\n7. **Abby Bot** — React.js\n8. **NG Terminal** — React.js\n9. **HRMS** — React.js\n10. **JK CarMart Directory**\n\n*PharmIT Services*\n11. **Field Force** — React.js, Microservices\n12. **MR ERP System** — React.js\n13. **PharmIT EVA**\n\nName any one and I'll go into detail.`,
    hi: `मैंने **3 कंपनियों में ${PROJECT_COUNT} projects** पर काम किया है।\n\n*Wealthmax Financial Advisory*\n1. **Protection & Mortgage CRM** — Angular 21, Nx, SSR, SignalR *(चालू)*\n2. **AI-Powered HRMS** — React.js, AI *(चालू)*\n3. **Amply Finance** — Next.js, SSR\n4. **Wealthmax Website Revamp** — Angular\n\n*People Central Pvt Ltd*\n5. **Hire Central** — React.js, AI\n6. **Reme** — Next.js, AI\n7. **Abby Bot** — React.js\n8. **NG Terminal** — React.js\n9. **HRMS** — React.js\n10. **JK CarMart Directory**\n\n*PharmIT Services*\n11. **Field Force** — React.js, Microservices\n12. **MR ERP System** — React.js\n13. **PharmIT EVA**\n\nकिसी का भी नाम लीजिए, मैं विस्तार से बताऊँगा।`,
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
    en: `I'm building two things right now, both at Wealthmax:\n\n- **Protection & Mortgage CRM** — a multi-tenant SaaS platform digitising the end-to-end mortgage & protection advisory workflow. Angular 21 + Nx monorepo, three role-based apps, Express SSR, SignalR.\n- **AI-Powered HRMS** — an HR platform in React built around an AI-driven attendance engine, with configurable shift scheduling, break tracking, leave workflows and attendance regularization.`,
    hi: `मैं अभी दो चीज़ें बना रहा हूँ, दोनों Wealthmax में:\n\n- **Protection & Mortgage CRM** — multi-tenant SaaS platform जो mortgage व protection advisory का पूरा workflow digital करता है। Angular 21 + Nx monorepo, तीन role-based apps, Express SSR, SignalR।\n- **AI-Powered HRMS** — React में HR platform, AI-driven attendance engine के साथ; configurable shift scheduling, break tracking, leave workflows और attendance regularization।`,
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
    hi: `**Wealthmax Website Revamp** — Angular\n\nमैंने corporate Wealthmax website को पूरी तरह नए सिरे से बनाया, पुरानी site की जगह:\n\n- Modular, component-driven architecture\n- Reusable UI primitives\n- Responsive, performance-tuned layout`,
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

  {
    id: 'proj-jk-carmart',
    ask: ['what is jk carmart', 'tell me about the car service directory'],
    keys: ['carmart', 'car', 'automotive', 'directory'],
    requires: ['carmart', 'automotive', 'car'],
    en: `**JK CarMart** — a directory of car service providers with location search and feedback *(People Central)*.`,
    hi: `**JK CarMart** — car service providers की directory, location search और feedback के साथ *(People Central)*।`,
  },
  {
    id: 'proj-eva',
    ask: ['what is pharmit eva', 'tell me about the eva sales platform'],
    keys: ['eva', 'presentations', 'youtube'],
    requires: ['eva'],
    en: `**PharmIT EVA** — a sales tool for client visits, with digital presentations, YouTube video and location tracking *(PharmIT Services)*.`,
    hi: `**PharmIT EVA** — client visits के लिए sales tool: digital presentations, YouTube video और location tracking *(PharmIT Services)*।`,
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
    en: `I can help in three areas:\n\n**1 · Frontend Engineering**\nProduction-grade apps in React.js, Next.js and Angular · modular component architectures that stay maintainable · responsive, accessible, performance-optimised interfaces · REST APIs and real-time data via SignalR/WebSockets.\n\n**2 · SaaS Product Development**\nMulti-tenant platforms with role-based access and org hierarchies · microservices and Nx monorepo foundations · SSR/SSG for first paint and SEO · complex business workflows turned into end-to-end products.\n\n**3 · AI Integration & Automation**\nResume parsing, document validation and fraud detection · no-code node-based tools and automated bot workflows · automating manual processes to cut overhead and human error · connecting AI services into existing products.`,
    hi: `मैं तीन क्षेत्रों में मदद कर सकता हूँ:\n\n**1 · Frontend Engineering**\nReact.js, Next.js और Angular में production-grade apps · modular component architecture जो बढ़ने पर भी maintainable रहे · responsive, accessible, performance-optimised interfaces · REST APIs और SignalR/WebSockets से real-time data।\n\n**2 · SaaS Product Development**\nRole-based access और org hierarchy वाले multi-tenant platforms · microservices और Nx monorepo की नींव · पहले paint और SEO के लिए SSR/SSG · जटिल business workflows को पूरे product में बदलना।\n\n**3 · AI Integration & Automation**\nResume parsing, document validation और fraud detection · no-code node-based tools और automated bot workflows · manual processes को automate करके overhead व ग़लतियाँ कम करना · AI services को मौजूदा products से जोड़ना।`,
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
    en: `You can reach me three ways, all on this page:\n\n- **Email** — [nekshan.kumar7@gmail.com](mailto:nekshan.kumar7@gmail.com)\n- **WhatsApp** — [+91 60050 86942](https://api.whatsapp.com/send?phone=+916005086942)\n- **Instagram** — [@niks_rajput_7](https://www.instagram.com/niks_rajput_7/)\n\nThere's also a **contact form** in the Contact section below — it emails me directly.\n\nEmail is the most reliable for anything professional.`,
    hi: `मुझ तक पहुँचने के तीन तरीक़े हैं, तीनों इसी page पर:\n\n- **Email** — [nekshan.kumar7@gmail.com](mailto:nekshan.kumar7@gmail.com)\n- **WhatsApp** — [+91 60050 86942](https://api.whatsapp.com/send?phone=+916005086942)\n- **Instagram** — [@niks_rajput_7](https://www.instagram.com/niks_rajput_7/)\n\nनीचे **Contact** section में एक form भी है — वो सीधे मुझे email भेजता है।\n\nकिसी professional बात के लिए email सबसे भरोसेमंद है।`,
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
    en: `Yes — there's a **Download CV** button at the top of this page, next to "Let's Talk". It downloads my resume as a PDF.\n\nIf you'd rather have it emailed, write to me at **nekshan.kumar7@gmail.com**.`,
    hi: `हाँ — इस page के ऊपर **Download CV** button है, "Let's Talk" के बग़ल में। उससे मेरा resume PDF में download हो जाता है।\n\nEmail पर चाहिए तो **nekshan.kumar7@gmail.com** पर मुझे लिख दीजिए।`,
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
    en: `I did my **B.Tech in Computer Science** from the **Model Institute of Engineering and Technology**, 2017 – 2021.`,
    hi: `मैंने **B.Tech, Computer Science** किया है — **Model Institute of Engineering and Technology**, 2017 – 2021।`,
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
    en: `I'm based in **Jammu & Kashmir, India**.\n\nI haven't said on this site whether I'd relocate or work remotely, so ask me directly: **nekshan.kumar7@gmail.com**`,
    hi: `मैं **Jammu & Kashmir, India** में रहता हूँ।\n\nRelocation या remote काम के बारे में मैंने यहाँ नहीं लिखा, तो सीधे मुझसे पूछिए: **nekshan.kumar7@gmail.com**`,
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
    en: `I don't put **salary, notice period or rates** on this site, and as my AI version I won't guess at numbers.\n\nLet's talk about it directly: **nekshan.kumar7@gmail.com**, or the contact form below. I'm currently **available for work**.`,
    hi: `**Salary, notice period या rates** मैंने इस site पर नहीं लिखे, और AI version होने के नाते मैं अंदाज़ा नहीं लगाऊँगा।\n\nइस पर सीधे बात करते हैं: **nekshan.kumar7@gmail.com**, या नीचे दिया contact form। मैं अभी **available for work** हूँ।`,
  },
]

/* ---- Small talk ----------------------------------------------------------
 * Register note: NIKS AI speaks as Nekshan, in the first person, but always
 * says it is his AI version when asked who it is. Composed and specific: no
 * exclamation-mark cheer, no filler.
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
    keys: ['who', 'are', 'you', 'your', 'ai', 'bot', 'robot', 'human', 'real', 'name', 'niks', 'tum'],
    en: `I'm **NIKS AI**, the AI version of Nekshan Kumar.\n\nI talk the way he'd show you around himself, but I'm not him live. My answers were written in advance from this portfolio, so I don't make things up. To talk to the real Nekshan, write to **nekshan.kumar7@gmail.com**.`,
    hi: `मैं **NIKS AI** हूँ — नेक्शन कुमार का AI version।\n\nमैं आपको portfolio वैसे ही दिखाता हूँ जैसे वे ख़ुद दिखाते, पर मैं live नेक्शन नहीं हूँ। मेरे जवाब इसी portfolio से पहले से लिखे गए हैं, इसलिए मैं कुछ मनगढ़ंत नहीं बोलता। असली नेक्शन से बात करनी हो तो **nekshan.kumar7@gmail.com** पर लिखिए।`,
  },
  {
    id: 'how-are-you',
    ask: ['how are you', 'how is it going', 'whats up', 'how do you do'],
    keys: ['how', 'are', 'you', 'fine', 'going', 'doing', 'kaise', 'haal'],
    en: `I'm doing well, thanks for asking.\n\nWant me to **walk you through the portfolio**? Or ask me about my experience, my stack or any project.`,
    hi: `मैं ठीक हूँ, शुक्रिया।\n\nक्या मैं आपको **पूरा portfolio दिखाऊँ**? या मेरे अनुभव, stack या किसी project के बारे में पूछिए।`,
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
    en: `Say **"walk me through the portfolio"** and I'll show you around, section by section.\n\nOr ask me about:\n\n- **My background** and how much experience I have\n- **Companies** — Wealthmax, People Central, PharmIT\n- **My stack** — React, Next.js, Angular and what sits around them\n- **Projects** — any of the ${PROJECT_COUNT}, by name\n- **Services** I offer, and **how to reach me**\n\nType or speak, in English or Hindi. Say **"clear chat"** any time to wipe the history.`,
    hi: `कहिए **"portfolio दिखाओ"** और मैं आपको एक-एक section दिखाऊँगा।\n\nया इनके बारे में पूछिए:\n\n- **मेरा background** और मेरा अनुभव\n- **कंपनियाँ** — Wealthmax, People Central, PharmIT\n- **मेरा stack** — React, Next.js, Angular और उसके साथ का सब कुछ\n- **Projects** — ${PROJECT_COUNT} में से किसी का भी नाम लेकर\n- **Services** जो मैं देता हूँ, और **मुझ तक कैसे पहुँचें**\n\nTyping कीजिए या बोलिए, हिंदी या English में। History मिटानी हो तो कहिए **"chat clear karo"**।`,
  },
  {
    id: 'thanks',
    ask: ['thanks', 'thank you', 'thanks a lot', 'appreciate it', 'cool thanks'],
    keys: ['thanks', 'thank', 'thankyou', 'shukriya', 'dhanyavad'],
    en: `My pleasure. If you want to know anything else about my work, just ask.`,
    hi: `खुशी हुई। मेरे काम के बारे में और कुछ जानना हो, तो पूछ लीजिए।`,
  },
  {
    id: 'bye',
    ask: ['bye', 'goodbye', 'see you', 'thats all', 'that is all'],
    keys: ['bye', 'goodbye', 'later', 'alvida', 'namaskar'],
    en: `Thanks for stopping by.\n\nIf you'd like to talk further, write to me at **nekshan.kumar7@gmail.com**.`,
    hi: `यहाँ आने के लिए धन्यवाद।\n\nआगे बात करनी हो, तो मुझे **nekshan.kumar7@gmail.com** पर लिखिए।`,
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
    en: `Yes, I'm **available for work**.\n\nThe quickest way is email: **nekshan.kumar7@gmail.com**, or the contact form further down this page.\n\nNotice period and compensation are best discussed with me directly.`,
    hi: `हाँ, मैं **available for work** हूँ।\n\nसबसे सीधा रास्ता email है: **nekshan.kumar7@gmail.com**, या इसी page पर नीचे दिया contact form।\n\nNotice period और compensation पर सीधे मुझसे बात करना बेहतर है।`,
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
      en: `Done — history cleared. We're starting fresh.\n\nAsk me anything about my experience, stack or projects.`,
      hi: `हो गया — history साफ़ कर दी। हम नए सिरे से शुरू कर रहे हैं।\n\nमेरे अनुभव, stack या projects के बारे में कुछ भी पूछिए।`,
    },
  },
]

export const FALLBACK = {
  en: `I haven't covered that on this site, so I won't guess.\n\nAsk me about my roles, my stack, my projects, my services or how to reach me. For anything else, write to me at **nekshan.kumar7@gmail.com**.`,
  hi: `इसके बारे में मैंने इस site पर नहीं लिखा, इसलिए अंदाज़ा नहीं लगाऊँगा।\n\nमेरी roles, stack, projects, services या contact के बारे में पूछिए। बाकी किसी भी बात के लिए मुझे **nekshan.kumar7@gmail.com** पर लिखिए।`,
}

/**
 * Used when a question is *nearly* a match — close enough to name a topic, not
 * close enough to answer outright. Better than a flat "I don't know" when
 * speech recognition has mangled the words.
 */
export const NEAR_MISS = {
  en: (topic) => `I didn't quite catch that, so I won't guess at an answer.\n\nIf you meant **${topic}**, say so and I'll give you the full picture. Otherwise, try naming a company, a project, or the part of my background you're after.`,
  hi: (topic) => `मैं ठीक से समझ नहीं पाया, इसलिए अंदाज़ा नहीं लगाऊँगा।\n\nअगर आपका मतलब **${topic}** से था, तो बता दीजिए — मैं पूरी जानकारी दूँगा। वरना किसी कंपनी, project, या मेरे background के उस हिस्से का नाम लीजिए जो आप जानना चाहते हैं।`,
}

/** Human-readable topic labels, for NEAR_MISS prompts. */
export const TOPIC_LABELS = {
  en: {
    intro: 'who I am',
    'current-role': 'my current role',
    companies: 'the companies I have worked at',
    'experience-years': 'how much experience I have',
    walkthrough: 'a walkthrough of my career',
    domains: 'the industries I have worked in',
    leadership: 'my leadership experience',
    'team-size': 'the size of the team I lead',
    strengths: 'what I am strongest at',
    'co-wealthmax': 'my work at Wealthmax',
    'co-people-central': 'my work at People Central',
    'co-pharmit': 'my work at PharmIT',
    skills: 'my technical skills',
    'skill-react': 'my React work',
    'skill-nextjs': 'my Next.js work',
    'skill-angular': 'my Angular work',
    'skill-styling': 'my CSS and styling skills',
    'ai-work': 'my AI work',
    'saas-architecture': 'my SaaS architecture work',
    'react-vs-angular': 'React versus Angular',
    'projects-list': 'my full project list',
    'current-projects': 'what I am building right now',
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
    'proj-jk-carmart': 'JK CarMart',
    'proj-eva': 'PharmIT EVA',
    services: 'the services I offer',
    contact: 'how to contact me',
    socials: 'my social profiles',
    resume: 'my resume',
    'gap-education': 'my education',
    'gap-location': 'where I am based',
    'gap-terms': 'salary and notice period',
  },
  hi: {
    intro: 'मैं कौन हूँ',
    'current-role': 'मेरी मौजूदा role',
    companies: 'मैंने किन कंपनियों में काम किया',
    'experience-years': 'मेरे पास कितना अनुभव है',
    walkthrough: 'मेरे पूरे करियर का सफ़र',
    domains: 'किन industries में काम किया',
    leadership: 'मेरा leadership अनुभव',
    'team-size': 'मेरी team का size',
    strengths: 'मेरी सबसे बड़ी ख़ूबियाँ',
    'co-wealthmax': 'Wealthmax में मेरा काम',
    'co-people-central': 'People Central में मेरा काम',
    'co-pharmit': 'PharmIT में मेरा काम',
    skills: 'मेरी technical skills',
    'skill-react': 'मेरा React काम',
    'skill-nextjs': 'मेरा Next.js काम',
    'skill-angular': 'मेरा Angular काम',
    'skill-styling': 'मेरी CSS और styling skills',
    'ai-work': 'मेरा AI काम',
    'saas-architecture': 'मेरा SaaS architecture काम',
    'react-vs-angular': 'React बनाम Angular',
    'projects-list': 'मेरे सारे projects',
    'current-projects': 'मैं अभी क्या बना रहा हूँ',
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
    'proj-jk-carmart': 'JK CarMart',
    'proj-eva': 'PharmIT EVA',
    services: 'मैं कौन-सी services देता हूँ',
    contact: 'मुझसे संपर्क कैसे करें',
    socials: 'मेरे social profiles',
    resume: 'मेरा resume',
    'gap-education': 'मेरी पढ़ाई',
    'gap-location': 'मैं कहाँ रहता हूँ',
    'gap-terms': 'salary और notice period',
  },
}

export const GREETING = {
  en: `Hi, good to have you here.\n\nI'm **NIKS AI**, the AI version of Nekshan. Say **"walk me through the portfolio"** and I'll show you around, or ask me anything about my work.`,
  hi: `नमस्ते, आपका यहाँ आना अच्छा लगा।\n\nमैं **NIKS AI** हूँ, नेक्शन का AI version। कहिए **"portfolio दिखाओ"** और मैं आपको सब दिखाऊँगा, या मेरे काम के बारे में कुछ भी पूछिए।`,
}
