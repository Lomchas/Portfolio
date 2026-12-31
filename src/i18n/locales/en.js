/**
 * English dictionary.
 */
export default {
  nav: {
    home: "Home",
    about: "About-Me",
    cv: "CV",
    portfolio: "Web-Portfolio",
    ai: "Services",
    contact: "Contact-Me",
  },
  home: {
    hi: "👋 Hi there, I'm",
    viewWork: "View my work 🚀",
    getInTouch: "Get in touch",
    skillsArea: "{area} skills",
    abilities: {
      eyebrow: "— Full-stack abilities",
      title: "Not just familiar with tools: I master them in real context",
      lead: "The technologies above are my toolbox, but this is what I actually do with them: abilities proven solving problems in a demanding industrial environment.",
      items: {
        problems: { t: "Problem solving", x: "I diagnose real processes, find the bottleneck and build the technical solution that removes it, with an analytical, practical mindset." },
        industrial: { t: "Industrial experience", x: "Development in automotive manufacturing (Renault Sofasa): processes with strict quality, traceability and real-time production standards." },
        apis: { t: "Systems integration", x: "I connect apps, APIs, databases and existing tools (Excel, Gmail, ERP) so information flows between systems without manual work." },
        ai: { t: "Applied AI", x: "LLMs in production: prompt engineering, smart automations and assistants that save hours of work every week — not empty demos." },
        architecture: { t: "Solution design", x: "I think from frontend to backend: simple, maintainable architectures that grow with the business instead of complicating it." },
        delivery: { t: "End-to-end delivery", x: "From analysis to deploy and training: I don't just write code, I deliver solutions running in the hands of those who will use them." },
      },
    },
  },
  levels: {
    expert: "Expert",
    advanced: "Advanced",
    proficient: "Proficient",
    intermediate: "Intermediate",
    familiar: "Familiar",
  },
  about: {
    eyebrow: "— About Me",
    whoAmI: "Who am I? 🙋‍♂️",
    description:
      "Full-stack developer with real experience in automotive manufacturing (Renault Sofasa): I automate industrial and administrative processes with AI and integrations that today save hours of work every week. Frontend, backend and AI in production. If your company needs to optimize processes, I know how to build it.",
    hireMe: "Hire Me! 🚀",
    checkCv: "Check out my CV 📄",
    skillsCount: "{n} skills",
    areas: {
      frontend: "Frontend",
      backend: "Backend",
      plus: "Plus",
    },
  },
  projects: {
    connectedGuideTitle: "Connected cases",
    connectedGuideVersion: "V6 guide · available when the suite is published",
    connectedGuideDescription: "Three journeys with fictional data: receiving and replenishment, collection review, and dispatch planning. Guide in Spanish.",
    connectedGuideAction: "Open V6 guide",
    all: "All",
    filterLabel: "Filter by discipline",
    search: "Search by technology or name",
    searchHint: "E.g. Vue, REST, Campo",
    clear: "Reset filters",
    results: "{count} projects found",
    empty: "No projects match these filters.",
    screenshot: "application screenshot",
    workflow: "Test workflow",
    evidence: "Verifiable output",
    limits: "Pilot limitations",
    caseGuide: "Case guide",
    detailsLink: "Individual case",
    catalogNote: "Eight demonstrable tools with fictional sample data and optional file imports. These are not enterprise deployments and require no paid accounts.",
    norteEvidence: "The plan shows units covered, shortages and estimated recoverable margin; confirm and export transfers.",
    norteLimit: "One-day demand and unit transport costs; local inventory, not ERP.",
    orbitaEvidence: "The timeline recalculates dates, critical path, float and overlaps; export CSV and JSON.",
    orbitaLimit: "Calendar excludes holidays; the manager resolves resource conflicts.",
    reconixEvidence: "The report separates automatic matches, ambiguities and unmatched entries, with reasons for manual decisions.",
    reconixLimit: "Does not book payments or write to Siigo; ambiguous matches require human review.",
    rutaEvidence: "The dispatch sheet reports route, distance and estimated schedule. The distance matrix can be directional.",
    rutaLimit: "Without a matrix, uses straight-line distances; no GPS navigation or traffic data.",
    campoEvidence: "Save local evidence, export identified open issues to Guardia, and verify corrective work.",
    campoLimit: "PWA data belongs to the browser/device; Guardia CSV excludes photos and personal details.",
    conteoEvidence: "Close an inventory session and export discrepancies and recounts; keyboard entry is supported.",
    conteoLimit: "Device-local PWA; camera support depends on permissions and BarcodeDetector.",
    guardiaEvidence: "The handover report groups overdue incidents by team and exports an owner-assigned queue.",
    guardiaLimit: "No automatic synchronization or messaging; people review inputs and own decisions.",
    abastoEvidence: "Generate supplier proposals and coverage estimates; block over-budget downloads.",
    abastoLimit: "Simple weighted forecast assumes incoming stock arrives and excludes shipping and extra taxes.",
    gallery: "Selected projects",
    automation: "Automation",
    launch: "Open app",
    quickTest: "Try the sample",
    guide: "Eight use cases (Spanish)",
    norte: "A café has stock to spare at one branch and shortages at two others. Norte weighs margin, transport cost and capacity.",
    norteTry: "Reduce capacity from 65 to 40 units. Compare margin and unmet demand before confirming.",
    orbita: "A store opening depends on two installations assigned to one person. Órbita flags overlaps and highlights tasks that can delay opening.",
    orbitaTry: "Reassign the network installation to someone available. Both tasks should clear their conflict warnings.",
    reconix: "One COP 450,000 payment appears twice in the ledger. Reconix compares two CSV files and asks for evidence before accepting a disputed match.",
    reconixTry: "Review B02, select L02 and log a receipt. L03 remains open.",
    ruta: "A driver needs to visit several clients before returning to the warehouse. Ruta plans stops and arrival times using your road distances or straight lines.",
    rutaTry: "Remove the return trip and recalculate. Compare distance and finish time.",
    campo: "Three bags arrive with damaged seals. An inspector can document the damage offline, assign corrective work and verify replacement.",
    campoTry: "Flag the seal, assign the action and export open issues for Guardia.",
    conteo: "A warehouse auditor counts without seeing expected stock. Conteo reveals discrepancies for a recount and stores the final snapshot offline.",
    conteoTry: "Count 15, 12 and 24 units in order. The first item is one unit short.",
    guardia: "At shift change, support staff need overdue cases and named owners. Guardia deduplicates the input and sorts the queue by team.",
    guardiaTry: "Filter overdue incidents, assign an owner and export the queue. You can also import a Campo file.",
    abasto: "A replenishment order exceeds the budget. Abasto uses a week of sales and incoming stock to propose whole packs by supplier.",
    abastoTry: "The sample is COP 147,000 over budget. Prioritize by days of stock and review items below target.",
    title: "Portfolio",
    frontend: "Frontend",
    backend: "Backend",
    mobile: "Mobile",
    openRepo: "Open repository! 💻",
    tryApp: "Try the app! 📲",
    openDeploy: "Open deploy! 🚀",
title: "This is automation: watch the robot work",
    lead: "On the left, the chaos of manual work. On the right, your operation in order. The arm picks each process and puts it in place, without tiring and without errors. That's how automation works for you.",
    manual: "Manual (today)",
    auto: "Automated",
    counter: "{done} of {total} processes in place",
    restart: "Restart demo",
    caption: "One single payment, and the flow works for you 24/7.",
    items: {
      c1: "Reports",
      c2: "Invoices",
      c3: "Emails",
      c4: "Requests",
      c5: "Orders",
      c6: "Contracts"
    },
  },
  ai: {
    eyebrow: "— Automation & AI for businesses",
    title: "Your business, on autopilot",
    subtitle: "I help micro and small businesses automate workflows and integrate AI tools: fewer repetitive tasks, fewer errors and more time for what actually grows your business.",
    badges: {
      workflows: "⚙️ Workflow automation",
      ai: "🤖 AI integration",
      apis: "🔌 Tool connections",
      data: "📊 Automated reports"
    },
    pillarsTitle: "Every process in your company can be better",
    pillars: {
      automate: {
        t: "Automate",
        x: "Turn manual, repetitive tasks into automatic workflows that work for you 24/7, error-free."
      },
      speed: {
        t: "Speed up",
        x: "Reduce hours of work to minutes: quotes, reports, emails and documents generated instantly."
      },
      optimize: {
        t: "Optimize",
        x: "Detect bottlenecks and remove unnecessary steps with real data from your own processes."
      },
      maximize: {
        t: "Maximize",
        x: "Increase your team's output without hiring more staff: do more with what you already have."
      }
    },
    servicesTitle: "What I can automate for you",
    services: {
      s1: {
        t: "Workflows",
        x: "Approvals, internal requests, orders and recurring tasks turned into end-to-end automatic processes."
      },
      s2: {
        t: "AI customer care",
        x: "Chatbots and assistants that answer your customers, book appointments and escalate complex cases to your team."
      },
      s3: {
        t: "Automated reports",
        x: "Reports and dashboards generated on their own from your spreadsheets or systems, ready every morning."
      },
      s4: {
        t: "Tool integrations",
        x: "I connect WhatsApp, Gmail, Excel, your ERP or CRM via APIs and webhooks so your systems talk to each other."
      },
      s5: {
        t: "Documents & content",
        x: "AI-assisted generation of quotes, proposals, emails and marketing material with your brand identity."
      },
      s6: {
        t: "Data extraction",
        x: "Automatic reading of invoices, purchase orders and forms: data reaches your system without manual entry."
      }
    },
    casesTitle: "Success stories",
    casesNote: "Sample cases — real client metrics coming soon.",
    cases: {
      c1: {
        tag: "🏭 Manufacturing",
        title: "Document automation",
        text: "Digitalization and document handling of internal requests combining AI with scripts and integrations.",
        result: "⏱️ -12 h/week of manual work"
      },
      c2: {
        tag: "🛠️ Operations",
        title: "Production reports",
        text: "AI-assisted planning and monitoring to identify bottlenecks on the shop floor.",
        result: "📈 +18% line throughput"
      },
      c3: {
        tag: "💼 Administrative",
        title: "AI-powered requests",
        text: "Automated flow of internal requests and emails with AI-assisted classification and replies.",
        result: "✉️ 5× faster response"
      }
    },
    processTitle: "How do we work?",
    process: {
      step1: {
        t: "1. Diagnosis",
        x: "We talk about your processes and detect together where the most time is being wasted."
      },
      step2: {
        t: "2. Proposal",
        x: "You get a clear proposal: what gets automated, with which tools, how much it costs and how much you save."
      },
      step3: {
        t: "3. Implementation",
        x: "I develop and integrate the solution into your current tools, with training for your team."
      },
      step4: {
        t: "4. Support",
        x: "Follow-up and adjustments after delivery: the solution evolves with your business."
      }
    },
    plansTitle: "Plans for every business size",
    plansNote: "Reference pricing — the final quote depends on scope.",
    plans: {
      p1: {
        name: "Starter",
        price: "From $300 USD",
        desc: "To take the first step.",
        f1: "✓ 1 automated workflow",
        f2: "✓ 2 tool integrations",
        f3: "✓ Basic training",
        f4: "✓ 2 weeks of support",
        cta: "Get a quote"
      },
      p2: {
        name: "Growth",
        price: "From $800 USD",
        desc: "The SME favorite.",
        f1: "✓ Up to 3 automated workflows",
        f2: "✓ AI assistant or chatbot",
        f3: "✓ Automated reports",
        f4: "✓ 1 month of support",
        cta: "Get a quote",
        featured: "⭐ Most popular"
      },
      p3: {
        name: "Custom",
        price: "Quote",
        desc: "For specific needs.",
        f1: "✓ Unlimited scope",
        f2: "✓ Complex integrations (ERP/CRM)",
        f3: "✓ Custom AI agents",
        f4: "✓ Ongoing support & evolution",
        cta: "Talk"
      }
    },
    ctaTitle: "Request your free quote",
    ctaText: "Tell me which process is taking up most of your time and I'll send you a proposal with estimated savings in under 24 hours.",
    ctaButton: "✉️ Send my quote request",
    ctaMailSubject: "Automation / AI quote request",
    ctaMailBody: "Hi Daniel, I'd like to quote an automation project. My company is: [name]. The process I want to automate is: [describe].",
    expBadge: "✅ Proven experience · Renault Sofasa Colombia",
  examples: {
    title: "Did you know this can be automated?",
    lead: "These are processes almost every company still does by hand today. Click on yours and see what it looks like once automated.",
    beforeLabel: "Today (manual)",
    afterLabel: "Automated",
    saveLabel: "Estimated saving",
    quoteBtn: "🚀 Automate this process",
    mailSubject: "Quote: {name}",
    mailBody: "Hi Daniel, I saw the \"{name}\" example on your portfolio and that process is exactly what my company does today. I'd like a proposal to automate it.",
    items: {
      reports: {
        t: "Reports & consolidations",
        manual: "Every week someone copies, pastes and cross-checks data from several sheets to build the management report. Hours of work, typical errors and late deliveries.",
        auto: "The report builds itself from your data sources and lands in the team's inbox every morning: ready, error-free, no one has to build it.",
        save: "6-10 h/week"
      },
      invoices: {
        t: "Invoices & purchase orders",
        manual: "Invoice and order data gets typed into the system by hand. It's slow, and data-entry errors become expensive later.",
        auto: "AI-powered invoice and order reading: validated data lands directly in your system, with no manual entry.",
        save: "-90% data-entry errors"
      },
      emails: {
        t: "Emails & internal requests",
        manual: "Requests arrive by email, get lost, get forgotten or sit for days in the wrong inbox. Nobody knows who should reply.",
        auto: "Automated flow: AI classifies each request, routes it correctly, gets an instant reply and leaves a full audit trail.",
        save: "Minutes, not days, to reply"
      },
      support: {
        t: "Customer support",
        manual: "WhatsApp and social media overflowing: customers wait for hours, sales get lost and your team can't keep up.",
        auto: "An AI assistant that answers 24/7, books appointments and automatically escalates complex cases to your team.",
        save: "24/7 coverage without hiring"
      }
    }
  },
  simulator: {
    title: "Calculator: how much is manual work costing you?",
    lead: "Move the controls with YOUR company's numbers and see in real time how much money and hours that manual process is eating.",
    currencyLabel: "Currency",
    currencies: {
      cop: "COP · pesos",
      usd: "USD · dollars"
    },
    step1: "1. Which process do you want to automate?",
    step2: "2. How many hours a week does your team spend on it?",
    step3: "3. What does an hour of that team cost?",
    peopleLabel: "4. How many people take part in the process?",
    costHint: "Tip: monthly salary ÷ 160 ≈ hourly cost.",
    processes: {
      reports: "Reports",
      invoices: "Invoicing",
      emails: "Emails & requests",
      support: "Customer support",
      other: "Other process"
    },
    resultsTitle: "What this process costs you today",
    hoursMonth: "Hours/month",
    costMonth: "Monthly cost",
    costYear: "Yearly cost",
    autoTitle: "Automated, it would be:",
    autoOnce: "Estimated one-time payment",
    savingsYear: "First-year savings",
    paybackLabel: "Return",
    payback: "Pays for itself in ~{n} months",
    paybackFast: "Pays for itself in under 1 month",
    disclaimer: "Indicative estimates using industry averages; the final proposal is tailored to your process.",
    cta: "✉️ Get my proposal with these numbers",
    mailSubject: "Proposal: automate my process",
    mailBody: "Hi Daniel, I used the calculator on your portfolio. My team spends {hours} hours/week on \"{process}\" with {people} people, at {cost}/hour. According to your calculator we're spending {month}/month ({year}/year). I'd like a proposal to automate it."
  },
  demo: {
    title: "This is automation: watch the robot work",
    lead: "On the left, the chaos of manual work. On the right, your operation in order. The arm picks each process with precision and puts it in place, without tiring and without errors. That's how automation works for you.",
    manual: "Manual (today)",
    auto: "Automated",
    counter: "{done} of {total} processes in place",
    restart: "Restart demo",
    caption: "One single payment, and the flow works for you 24/7.",
    items: {
      c1: "Reports",
      c2: "Invoices",
      c3: "Emails",
      c4: "Requests",
      c5: "Orders",
      c6: "Contracts"
    }
  },
  },
  contact: {
    sendSuccess: "Message sent.",
    sendFailure: "Delivery could not be confirmed. Please try again later.",
    eyebrow: "— Contact me",
    title: "Let's build something together",
    lead: "Have a project, an idea or an automation in mind? Tell me about it and I'll get back to you fast.",
    availability: "Available for new projects",
    email: "Email",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    location: "Location",
    copyEmail: "Copy email",
    copied: "Copied!",
    nameLabel: "Your name",
    emailLabel: "Your email",
    messageLabel: "Tell me about your project…",
    nameError: "Please tell me your name",
    emailError: "Enter a valid email",
    send: "Send message 🚀",
    sendMessage: "Send message 🚀",
    sending: "Sending…",
    sendingButton: "Sending…",
    sendingText: "Sending your message…",
    validation: "Please check the highlighted fields",
    validationError: "Please check the highlighted fields",
    messagePlaceholder: "Tell me about your project…",
  },
  cv: {
    title: "My Curriculum Vitae",
    fullscreen: "⛶ Fullscreen",
    exitFullscreen: "⤡ Exit fullscreen",
    downloadPdf: "Download PDF ⬇",
    download: "Download",
    downloadBottom: "Download PDF ⬇",
    openPdf: "Open PDF ↗",
    downloadHere: "Download it here! ⬇",
  },
  footer: {
    position: "Position",
    location: "Location",
    email: "Email",
  },
  loading: {
    title: "Loading...",
    text: "Please wait a few seconds, I'm using a free hosting so I have to wait 50 secs for the first request. Thanks a lot in advance!",
  },
};