/**
 * The guided tour: what NIKS AI says and points at, stop by stop.
 *
 * `id`     — the page section, and the name of its voice recording:
 *            src/assets/voice/en/tour-<id>.mp3 (see the README there).
 * `target` — optional CSS selector for the one thing a line is about. Without
 *            it the whole section is the subject.
 *
 * Lines avoid figures that change over time, such as years of experience, so a
 * recording doesn't go out of date. If you edit a line, re-record that stop.
 */
export const TOUR = [
  {
    id: 'header',
    title: { en: 'Welcome', hi: 'स्वागत' },
    lines: [
      {
        en: "Hi, I'm the AI version of Nekshan Kumar. Let me show you around my portfolio.",
        hi: 'नमस्ते, मैं नेक्शन कुमार का AI version हूँ। चलिए, आपको अपना portfolio दिखाता हूँ।',
      },
      {
        en: "I'm a senior frontend developer and team lead, and I'm available for work. Stop me any time to ask a question.",
        hi: 'मैं senior frontend developer और team lead हूँ, और काम के लिए available हूँ। बीच में कभी भी रोककर सवाल पूछ सकते हैं।',
      },
    ],
  },
  {
    id: 'about',
    title: { en: 'About me', hi: 'मेरे बारे में' },
    lines: [
      {
        target: '#about .about_lead',
        en: 'I started in December 2022, building React apps for a pharmaceutical company.',
        hi: 'मैंने December 2022 में शुरुआत की, एक pharmaceutical company के लिए React apps बनाकर।',
      },
      {
        target: '#about .about_lead',
        en: 'Then I spent two and a half years on hiring and expense software. Today I lead the frontend at Wealthmax Financial Advisory.',
        hi: 'फिर ढाई साल hiring और expense software पर काम किया। आज मैं Wealthmax Financial Advisory में frontend lead करता हूँ।',
      },
    ],
  },
  {
    id: 'experience',
    title: { en: 'My skills', hi: 'मेरी skills' },
    lines: [
      {
        target: '#experience .experience_panel',
        en: 'These are my main tools. React, Next.js and Angular are the three I build products with.',
        hi: 'ये मेरे मुख्य tools हैं। React, Next.js और Angular, इन्हीं तीन में मैं products बनाता हूँ।',
      },
      {
        target: '#experience .experience_panel-log',
        en: 'And this is what I use around them, from real-time data to getting a release out.',
        hi: 'और ये वो चीज़ें हैं जो मैं उनके साथ इस्तेमाल करता हूँ, real-time data से लेकर release तक।',
      },
    ],
  },
  {
    id: 'work',
    title: { en: 'Where I have worked', hi: 'मैंने कहाँ काम किया' },
    lines: [
      {
        target: '#work .work_item:nth-child(1)',
        en: 'This is my current job. At Wealthmax I lead the frontend team, make the architecture decisions, and still build.',
        hi: 'ये मेरी अभी की job है। Wealthmax में मैं frontend team lead करता हूँ, architecture के फ़ैसले लेता हूँ, और ख़ुद भी build करता हूँ।',
      },
      {
        target: '#work .work_item:nth-child(2)',
        en: 'Before that, at People Central, I delivered five SaaS products. My work with AI features started there.',
        hi: 'उससे पहले People Central में मैंने पाँच SaaS products दिए। AI features पर मेरा काम वहीं से शुरू हुआ।',
      },
      {
        target: '#work .work_item:nth-child(3)',
        en: 'And PharmIT is where I began, building software for pharmaceutical field teams.',
        hi: 'और PharmIT से मेरी शुरुआत हुई, जहाँ मैंने pharmaceutical field teams के लिए software बनाया।',
      },
    ],
  },
  {
    id: 'portfolio',
    title: { en: 'My projects', hi: 'मेरे projects' },
    lines: [
      {
        target: '#portfolio .portfolio_group:nth-child(1) .portfolio_item:nth-child(1)',
        en: "This is what I'm building now: a mortgage and protection CRM. Clients, advisers and admins each get their own app, all from one codebase.",
        hi: 'ये मैं अभी बना रहा हूँ: mortgage और protection का CRM। Clients, advisers और admins, सबकी अपनी app है, और सब एक ही codebase से।',
      },
      {
        target: '#portfolio .portfolio_group:nth-child(2) .portfolio_item:nth-child(1)',
        en: 'Hire Central is a hiring platform. It reads resumes, writes job descriptions, and even runs interviews with a bot.',
        hi: 'Hire Central एक hiring platform है। ये resumes पढ़ता है, job descriptions लिखता है, और bot से interview भी करवाता है।',
      },
      {
        target: '#portfolio .portfolio_group:nth-child(2) .portfolio_item:nth-child(2)',
        en: 'Reme handles expense claims. You send a receipt, even on WhatsApp, and AI checks whether it looks genuine.',
        hi: 'Reme expense claims संभालता है। आप receipt भेजिए, WhatsApp पर भी, और AI जाँचता है कि वो सही लगती है या नहीं।',
      },
      {
        target: '#portfolio .portfolio_group:nth-child(3)',
        en: 'And these are my first projects, from PharmIT. Ask me about any of them by name.',
        hi: 'और ये मेरे शुरुआती projects हैं, PharmIT से। किसी का भी नाम लेकर मुझसे पूछिए।',
      },
    ],
  },
  {
    id: 'services',
    title: { en: 'How I can help', hi: 'मैं कैसे मदद कर सकता हूँ' },
    lines: [
      {
        target: '#services .service:nth-child(1)',
        en: 'I can help you in three ways. First, building or untangling a frontend.',
        hi: 'मैं तीन तरह से मदद कर सकता हूँ। पहला, frontend बनाना या उसे सुलझाना।',
      },
      {
        target: '#services .service:nth-child(2)',
        en: 'Second, taking a SaaS product from a business process to something people use.',
        hi: 'दूसरा, किसी business process को ऐसे SaaS product में बदलना जिसे लोग इस्तेमाल करें।',
      },
      {
        target: '#services .service:nth-child(3)',
        en: 'And third, adding AI to a product where it saves manual work.',
        hi: 'और तीसरा, product में AI वहाँ जोड़ना जहाँ हाथ का काम बचे।',
      },
    ],
  },
  {
    id: 'contact',
    title: { en: 'Get in touch', hi: 'संपर्क कीजिए' },
    lines: [
      {
        target: '#contact .contact_options',
        en: "That's my portfolio. If you'd like to work together, email or WhatsApp me.",
        hi: 'ये था मेरा portfolio। साथ काम करना चाहें, तो मुझे email या WhatsApp कीजिए।',
      },
      {
        target: '#contact .contact_form-wrap',
        en: 'Or write to me right here. This form comes straight to my inbox. Thanks for your time.',
        hi: 'या यहीं लिख दीजिए। ये form सीधे मेरे inbox में आता है। आपके समय के लिए धन्यवाद।',
      },
    ],
  },
]

/* "Walk me through it" means the page. "Walk me through your experience" is a
 * question with a written answer, so anything naming a topic is left alone. */
const TOUR_RE = [
  /\b(walk|take|guide|run) me (through|thru|around)(,? (it|this|that|the|your|his|whole|entire|full|portfolio|site|website|page|everything|please|now))*[\s.!?]*$/i,
  /\bshow me (around|everything)\b/i,
  /\b(start|begin|give me|take|do|want|restart)( (a|an|the|your|guided|quick|full|portfolio|me))* tour\b/i,
  /^\s*(guided |portfolio )?tour[\s.!?]*$/i,
  /\bportfolio (dikhao|dikha do|dikhaiye|ghumao)\b/i,
  /(portfolio|पोर्टफोलियो|पोर्टफ़ोलियो|सब कुछ)\s*(दिखाओ|दिखाइए|दिखा दो|दिखाएं|दिखाएँ|घुमाओ)/iu,
  /टूर\s*(शुरू|चालू|दो|दिखाओ|कराओ)/u,
]
export const isTourRequest = (text) => TOUR_RE.some((re) => re.test(text))

const card = (group, item) =>
  `#portfolio .portfolio_group:nth-child(${group}) .portfolio_item:nth-child(${item})`

/** What to walk over to while giving an answer, by the answer's `id`. */
export const ANSWER_SPOTS = {
  intro: '#about .about_lead',
  'current-role': '#work .work_item:nth-child(1)',
  companies: '#work .work_item:nth-child(1)',
  leadership: '#work .work_item:nth-child(1)',
  'co-wealthmax': '#work .work_item:nth-child(1)',
  'co-people-central': '#work .work_item:nth-child(2)',
  'co-pharmit': '#work .work_item:nth-child(3)',
  skills: '#experience .experience_panel',
  'skill-react': '#experience .experience_panel',
  'skill-nextjs': '#experience .experience_panel',
  'skill-angular': '#experience .experience_panel',
  'skill-styling': '#experience .experience_panel',
  'current-projects': card(1, 1),
  'proj-crm': card(1, 1),
  'proj-hrms-ai': card(1, 2),
  'proj-amply': card(1, 3),
  'proj-site-revamp': card(1, 4),
  'proj-hire-central': card(2, 1),
  'proj-reme': card(2, 2),
  'proj-abby': card(2, 3),
  'proj-ng-terminal': card(2, 4),
  'proj-hrms-pc': card(2, 5),
  'proj-jk-carmart': card(2, 6),
  'proj-field-force': card(3, 1),
  'proj-mr-erp': card(3, 2),
  'proj-eva': card(3, 3),
  'ai-work': '#services .service:nth-child(3)',
  services: '#services .service:nth-child(1)',
  contact: '#contact .contact_options',
  'hire-interest': '#contact .contact_options',
}

/* Said on its own during the tour, one of these steers it. */
const STEER = {
  next: /^(next|skip|skip this|go next|move on|agla|aage|aage chalo|अगला|आगे|आगे चलो|आगे बढ़ो)$/iu,
  back: /^(back|go back|previous|peeche|पीछे|पीछे चलो|पिछला)$/iu,
  resume: /^(continue|resume|go on|go ahead|carry on|play|chalo|jaari rakho|जारी रखो|चलो|चलिए)$/iu,
  restart: /^(restart|start (again|over)|from the (start|beginning)|phir se( shuru karo)?|फिर से( शुरू करो)?)$/iu,
  pause: /^(stop|wait|pause|hold on|one (second|minute|moment)|ek minute|ruko|rukiye|bas|रुको|रुकिए|बस|एक मिनट)$/iu,
  close: /^(end|(end|stop) (it|the tour)|exit|close|quit|bye|goodbye|band karo|बंद करो|अलविदा)$/iu,
}
export const steerFrom = (text) => {
  const said = text.trim().replace(/[.!?।,]+$/u, '').replace(/\s+please$/i, '')
  return Object.keys(STEER).find((k) => STEER[k].test(said)) || null
}
