/* =========================================================================
       SITE_DATA — SINGLE SOURCE OF TRUTH (Bound directly from site_data.json)
       Edit metrics, links, or projects here without touching layout markup.
    ========================================================================= */
    const SITE_DATA = {
      profile: {
        full_name: "Andrew Beliz Bouwens",
        held_title: "AI Business Analyst",
        location: "Grand Rapids, Michigan",
        email: "andrewrbouwens@gmail.com",
        linkedin: "https://linkedin.com/in/andrew-bebo",
        resume_pdf_url: null, // [MISSING: public-safe resume PDF filename]
        about_paragraphs: [
          "I work at the intersection of business operations, product execution, and applied AI. At Symphonic Distribution, I serve as an AI Business Analyst managing the roadmap, backlog, and quality gates for Aria—a customer-facing AI assistant handling more than 11,000 conversations a month and answering about 59% of support conversations without a ticket. My day-to-day sits where product thinking meets evaluation rigor: analyzing conversation logs by volume and severity, aligning sprint priorities with the VP of Product, writing specifications for engineering, and running controlled prompt experiments and blind human reviews before changes ship.",
          "Before moving into full-time AI work, I spent eight years in insurance operations and enterprise consulting. At Acrisure, I mapped end-to-end brokerage workflows across acquired agencies, delivered three automations from kickoff through rollout, and served as business analyst on a commercial-policy Document AI pilot—leading a 10-person annotation effort across roughly 250 policies. Earlier, I led three concurrent agile teams as a Digital Consultant at Protiviti and joined Kraft Lake Insurance Agency (the corporate brokerage arm of Farmers Insurance) as an early hire during its growth from 8 to 150 employees.",
          "That path shaped how I build: I care less about flashy demos and more about whether a system holds up under real traffic, passes field-level quality gates, and earns trust from the people who use it every day. I am currently pursuing an M.S. in Artificial Intelligence at Grand Valley State University (expected December 2029) and am bilingual in English and Spanish."
        ]
      },
      marquee_items: [
        "Multi-Agent Orchestration",
        "Controlled LLM Evals",
        "Langfuse Observability",
        "Human-in-the-Loop Rollouts",
        "Certified SAFe® Scrum Master",
        "Document AI & OCR",
        "8 Years Insurance Ops",
        "Bilingual English & Spanish"
      ],
      key_metrics: [
        {
          value: "11,000+",
          label: "Monthly AI Conversations (Aria)",
          note: "11,596 in Sept 2026"
        },
        {
          value: "~59%",
          label: "Answered Without a Ticket",
          note: "58.6% conservative count"
        },
        {
          value: "86.25%",
          label: "Offline Routing Pass Rate",
          note: "Up from 70.0% in controlled tests"
        },
        {
          value: "8 Years",
          label: "Insurance Operations & Tech",
          note: "Kraft Lake (Farmers) & Acrisure"
        }
      ],
      project_categories: [
        "All",
        "Production AI",
        "Evaluation & Vision",
        "InsurTech & Automation",
        "Applied ML & Research",
        "Personal Builds"
      ],
      projects: [
        {
          id: "aria-multi-agent",
          title: "Aria — Multi-Agent Customer Support AI (Launch & V2 Migration)",
          category: "Production AI",
          filter_group: "Production AI",
          association: "Symphonic Distribution",
          timeframe: "2025–2026",
          hero_metric: "11,000+ / mo",
          hero_metric_sub: "58.6% answered without a ticket · 86.25% offline routing",
          hook: "Customer-facing bilingual AI assistant handling 11,000+ monthly conversations across four specialist agents, backed by controlled evals and Langfuse tracing.",
          problem: "Music distribution clients generate high volumes of recurring account, release, subscription, and enrollment questions across English and Spanish. Scaling self-service required accurate, policy-safe responses without sacrificing trust or hiding truthful escalation paths.",
          architecture: "Launched V1 in April 2026 on a five-step OpenAI Agent Builder workflow with loops and state management, then migrated in November 2026 to Aria V2: a Laravel orchestrator routing across four specialist agents (Information, Release, Subscription, Enrollments) with versioned prompts and execution traces in Langfuse. Built golden datasets, 40 Given/When/Then QA scenarios, LLM-as-judge audits, and a help-center feedback loop that raised retrievable help articles from 156 to 254 of 353 in testing.",
          role: "AI Business Analyst — took Aria to launch, manage its roadmap and 60+ item backlog (~8 releases), align sprint priorities with the VP of Product, write engineering specs, led the product side of the V2 migration, and run the evaluation and QA program (authorized since Nov 2026 to promote noncontroversial prompt fixes).",
          stack: ["OpenAI Platform", "Laravel", "Langfuse", "Promptfoo", "Python", "Pandas", "Snowflake", "Mode", "Zendesk"],
          outcomes: [
            "11,000+ conversations/month (11,596 in Sept 2026) across English and Spanish",
            "Answers 58.6% (about 59%) of support conversations without a ticket (conservative count); incoming ticket volume declining",
            "70.0% → 86.25% offline routing pass rate in controlled prompt experiments (80 cases, 3 repeats; failures cut 72 → 33)",
            "2,384 conversations audited via LLM-as-judge; 350-case blind human review (224 comparable pairs) used to gate releases"
          ],
          url: null,
          url_note: "Proprietary production system (no public URL)"
        },
        {
          id: "askstylo-copilot",
          title: "AskStylo Copilot — Human-in-the-Loop Support Rollout",
          category: "AI Enablement & HITL",
          filter_group: "Production AI",
          association: "Symphonic Distribution",
          timeframe: "2026",
          hero_metric: "94.6% pasted",
          hero_metric_sub: "Across 9,629 assisted tickets (vendor-reported)",
          hook: "Operational rollout of a knowledge-base-grounded Zendesk reply copilot with mandatory human-in-the-loop approval across support operations.",
          problem: "Support agents spent significant time drafting repetitive, policy-heavy replies in Zendesk, while fully autonomous replies carried brand and accuracy risks on nuanced account tickets.",
          architecture: "Configured mandatory human-in-the-loop (HITL) review workflows inside Zendesk so every AI-drafted reply requires agent inspection and approval before sending, paired with vendor tone tuning, fallback rules, and SOP training.",
          role: "Operational Rollout & Vendor Lead — formalized workflows, trained all ~10 support agents, managed vendor tuning, and reported adoption results to support leadership.",
          stack: ["AskStylo Copilot", "Zendesk", "Help Center Knowledge Base", "HITL Workflows", "Change Management & SOPs"],
          outcomes: [
            "94.6% of AI-generated drafts pasted by agents across 9,629 assisted tickets (May 29–Aug 27, 2026, vendor-reported)",
            "Draft coverage expanded from 25.8% to 37.9% across roughly 10 support agents (vendor-reported)"
          ],
          url: null,
          url_note: "Internal Zendesk workflow (no public URL)"
        },
        {
          id: "artwork-validation-vision",
          title: "Album Artwork Validation Prototype & Vision Model Calibration",
          category: "Evaluation & Computer Vision",
          filter_group: "Evaluation & Vision",
          association: "Symphonic Distribution",
          timeframe: "2026",
          hero_metric: "5 models · 450 obs",
          hero_metric_sub: "583-release batch · macro F1 0.667–0.734",
          hook: "Python/FastAPI OCR + vision-model validation prototype and 5-model benchmark gate across 450+ music releases.",
          problem: "Music distribution requires verifying album cover artwork against release metadata (titles, artist credits, formatting rules) before delivery to streaming platforms—a manual bottleneck prone to inconsistency.",
          architecture: "Built a working Python/FastAPI prototype combining PaddleOCR, deterministic title and credit matching, optional vision-language model analysis with Pydantic-typed structured outputs, and approve/review/reject routing. Calibrated five frontier and open-weight vision models (OpenAI, Google Gemini, Qwen, Kimi, DeepSeek) on accuracy, latency, and cost.",
          role: "Prototype Driver & Evaluation Lead — defined schemas, built the repeatable CSV evaluation pipeline, ran the 583-release batch evaluation ahead of engineering handoff, and enforced quality gates.",
          stack: ["Python", "FastAPI", "Pydantic", "PaddleOCR", "OpenAI Vision", "Gemini", "Qwen", "Kimi", "DeepSeek"],
          outcomes: [
            "Calibrated 5 vision models across 450 artwork-review observations (macro F1 range 0.667–0.734), retaining the incumbent when cheaper challengers failed field-level accuracy gates",
            "Evaluated end-to-end prototype on a 583-release batch prior to engineering handoff"
          ],
          url: null,
          url_note: "Internal prototype & benchmark (no public URL)"
        },
        {
          id: "acrisure-doc-ai",
          title: "Commercial Policy & COI Document AI Pilot",
          category: "InsurTech & Document AI",
          filter_group: "InsurTech & Automation",
          association: "Acrisure, LLC",
          timeframe: "2024–2025",
          hero_metric: "~250 policies",
          hero_metric_sub: "10-person annotation effort · 100+ page packets",
          hook: "Document AI pilot matching Certificate of Insurance requests against 100+ page commercial policies, backed by a 10-person annotation program.",
          problem: "Reviewing Certificate of Insurance (COI) requests against complex, 100+ page commercial policy packets is slow, error-prone, and high-stakes across brokerage and MGA operations.",
          architecture: "Partnered with an external AI vendor and an internal agentic tool team (reaching an early staging build) to ingest commercial policy packets and compare requested coverage terms against actual policy language, supported by multi-round SME labeling.",
          role: "Business Analyst & Annotation Program Lead — led project meetings, coordinated vendor and internal engineering teams, managed 10 annotators over two months, and personally annotated and reviewed 50 policies.",
          stack: ["Document AI", "Applied Epic", "SME Data Annotation", "Excel ROI Modeling", "SOC 2 Review"],
          outcomes: [
            "Labeled ~250 commercial policy documents across a 10-person annotation effort over two months (50 personally annotated/reviewed)",
            "Delivered alongside broader Acrisure automation program: 3 shipped automations, 10 mapped processes across 4 agencies/MGAs, and a 33% drop in post-launch enhancement requests"
          ],
          url: null,
          url_note: "Enterprise brokerage pilot (no public URL)"
        },
        {
          id: "project-neon-cis635",
          title: "Project Neon — Grand Rapids Spatial Risk & Redlining Audit (CIS 635)",
          category: "Applied ML & Research",
          filter_group: "Applied ML & Research",
          association: "GVSU M.S. in Artificial Intelligence",
          timeframe: "Fall 2026",
          hero_metric: "4,803 parcels",
          hero_metric_sub: "Spatial Block CV & 1937 HOLC fairness audit",
          hook: "Three-part spatial data mining study on 4,803 Grand Rapids commercial and industrial parcels auditing exposure modeling, spatial leakage, and 1937 HOLC redlining fairness.",
          problem: "Standard ZIP-code (ZCTA) risk models obscure parcel-level spatial exposure and often suffer from spatial autocorrelation leakage under random train/test splits, while historical redlining footprints can introduce structural bias into predictive risk scores.",
          architecture: "Unified 4,803 Grand Rapids commercial/industrial parcel footprints (EPSG:6498) across three research questions: (1) parcel-level spatial exposure modeling vs. ZCTA baseline, (2) Spatial Block Cross-Validation vs. Random CV plus temporal holdout, and (3) a 1937 HOLC redlining fairness audit applying Feldman et al. (2015) Balanced Error Rate (BER) and geometric repair.",
          role: "Sole Graduate Researcher & Author — data engineering, spatial modeling, fairness auditing, KDD-style paper, reproducible Colab demo, and presentation.",
          stack: ["Python", "Pandas", "Scikit-Learn", "Geospatial Python (EPSG:6498)", "Google Colab", "Jupyter Notebooks"],
          outcomes: [
            "Published complete reproducible repository, KDD-style research report, interactive Colab demo, and presentation covering 4,803 parcels"
          ],
          url: "https://github.com/gimlyly/cis635-grand-rapids-spatial-risk",
          url_label: "View GitHub Repository ↗"
        },
        {
          id: "local-hybrid-rag",
          title: "Local Hybrid RAG Assistant (SQLite + ChromaDB + Ollama)",
          category: "Personal Build",
          filter_group: "Personal Builds",
          association: "Personal Project",
          timeframe: "2026",
          hero_metric: "0 API calls",
          hero_metric_sub: "SQLite + ChromaDB + Qwen 2.5 32B + Promptfoo",
          hook: "Privacy-first local Python RAG assistant combining deterministic SQLite lookups with ChromaDB vector search and automated Promptfoo hallucination tests.",
          problem: "Pure vector search struggles with exact numeric lookups (e.g., structured game stats), while pure SQL misses open-ended rules questions—and cloud LLM APIs add cost and latency for local experimentation.",
          architecture: "Built a query router in Python that directs exact stat lookups to SQLite and open-ended rules questions to a ChromaDB vector store (nomic-embed-text embeddings), synthesizing answers locally with Qwen 2.5 32B via Ollama and LangChain, gated by a Promptfoo test suite that fails builds on missing or invented facts.",
          role: "Solo Builder — architecture, hybrid routing, local LLM hosting, and automated eval suite.",
          stack: ["Python", "SQLite", "ChromaDB", "nomic-embed-text", "Ollama", "Qwen 2.5 32B", "LangChain", "Promptfoo"],
          outcomes: [
            "End-to-end local hybrid retrieval running with zero external API calls and automated regression gating via Promptfoo"
          ],
          url: null,
          url_note: "Public GitHub repo link coming soon"
        },
        {
          id: "claim-verified-resume-pipeline",
          title: "Claim-Verified Resume Tailoring Pipeline",
          category: "Personal Build",
          filter_group: "Personal Builds",
          association: "Personal Project",
          timeframe: "2026",
          hero_metric: "0 invented claims",
          hero_metric_sub: "Sealed YAML source of truth + automated validator",
          hook: "Deterministic guardrail pipeline that drafts role-specific resumes strictly from a sealed career database and blocks any untraceable claim or metric.",
          problem: "LLM-generated resumes routinely hallucinate metrics, inflate titles, or sneak in unverified skills that fail technical interviews and erode trust.",
          architecture: "Built a Ruby and Python workflow anchored to a single sealed master.yaml source of truth, paired with an automated validator that blocks banned words, retired claims, orphan skills, or untraceable numbers—plus automated job-fit scoring and interview study-guide generation.",
          role: "Solo Designer & Builder — schema design, truthfulness validation rules, scoring algorithm, and document generation pipeline.",
          stack: ["Ruby", "Python", "YAML / JSON Schema", "Claude Code", "OpenAI Codex", "PDF/DOCX Generation"],
          outcomes: [
            "Programmatic claim-traceability gate enforced on every generated document"
          ],
          url: null,
          url_note: "Public GitHub repo link coming soon"
        },
        {
          id: "local-llm-telegram-bot",
          title: "Self-Hosted LLM Telegram Bot (Infant & Child Food Safety)",
          category: "Personal Build",
          filter_group: "Personal Builds",
          association: "Personal Project",
          timeframe: "2026",
          hero_metric: "Local Ollama",
          hero_metric_sub: "Self-hosted LLM + Telegram Bot API",
          hook: "Self-hosted Ollama LLM chatbot integrated with Telegram for fast, on-device lookup of safe foods for infants and children.",
          problem: "Built as a hands-on personal prototype to explore local LLM serving, Telegram webhook/API integration, and conversational UX for everyday parenting questions.",
          architecture: "Deployed a local Ollama model behind a lightweight Telegram bot interface to handle conversational queries with custom prompting and local inference.",
          role: "Solo Builder — local model deployment, Telegram API integration, and prompt tuning.",
          stack: ["Ollama", "Self-Hosted LLMs", "Telegram Bot API", "Python"],
          outcomes: [
            "End-to-end self-hosted conversational bot running locally without cloud inference dependencies"
          ],
          url: null,
          url_note: "Public GitHub repo link coming soon"
        }
      ],
      experience: [
        {
          role: "AI Business Analyst",
          company: "Symphonic Distribution",
          company_context: "Music distribution and ancillary services",
          location: "Remote",
          dates: "09/2025 – Present",
          scope: "Manages the product roadmap, 60+ item backlog, evaluation framework, and operational rollout for customer-facing and internal AI systems across support and distribution workflows.",
          highlights: [
            "Took Aria, Symphonic's customer-facing AI chatbot, to launch in April 2026; by September 2026 it handled 11,000+ conversations/month (11,596 in Sept 2026) and answered 58.6% of support conversations without a ticket by a conservative count, alongside declining incoming ticket volume.",
            "Led the product side of Aria's November 2026 migration from OpenAI Agent Builder to a Laravel orchestrator over four specialist agents (Information, Release, Subscription, Enrollments) with versioned Langfuse prompts and 40 Given/When/Then QA scenarios.",
            "Raised Aria's offline routing pass rate from 70.0% to 86.25% in controlled prompt experiments (80 cases, 3 repeats; failures cut from 72 to 33), built LLM-as-judge audits over 2,384 conversations, and ran a 350-case blind human review (224 comparable pairs).",
            "Led the operational rollout of the AskStylo Copilot Zendesk integration across ~10 support agents with mandatory human-in-the-loop review; agents pasted 94.6% of drafts across 9,629 assisted tickets from May to August 2026 as draft coverage rose from 25.8% to 37.9% (vendor-reported).",
            "Calibrated five vision models on 450 artwork-review observations, drove a Python/FastAPI + PaddleOCR prototype across a 583-release batch, and caught a Spotify Discovery Mode recommendation anomaly affecting 71,858 entries (44.2% vs. 16.8% historical median).",
            "Led two company-wide 'AI Demo Hour' sessions averaging ~50 staff and built a reusable internal library of guides, prompts, and job aids."
          ]
        },
        {
          role: "Business Analyst, Intelligent Automation",
          company: "Acrisure, LLC",
          company_context: "Global insurance brokerage and fintech",
          location: "Grand Rapids, MI",
          dates: "05/2024 – 06/2025",
          scope: "Led process discovery, ROI modeling, agile delivery, and insurance systems integration across automation and Document AI initiatives in an M&A brokerage environment.",
          highlights: [
            "Managed delivery of three automations from kickoff through production rollout and mapped 10 end-to-end business processes with SMEs across four agencies and MGAs, separating high-ROI candidates from workflows needing cleanup first.",
            "Ran scrum teams (stepping in as acting Scrum Master) with structured stakeholder alignment calls and UAT sign-off plans, cutting post-launch enhancement requests by 33%.",
            "Served as business analyst on a commercial-policy Document AI pilot matching COI requests against 100+ page policies, leading a 10-person annotation effort over two months across ~250 policy documents (personally annotating and reviewing 50).",
            "Managed quote-to-bind platform integrations across brokers, MGAs, and carriers, built Excel ROI models to rank build order, and evaluated AI/ML vendors against SOC 2 compliance."
          ]
        },
        {
          role: "Digital Consultant",
          company: "Protiviti",
          company_context: "Global management and technology consulting",
          location: "Grand Rapids, MI",
          dates: "09/2022 – 03/2024",
          scope: "Delivered enterprise Adobe Experience Manager web modernization engagements for higher education clients across concurrent cross-functional agile teams.",
          highlights: [
            "Led three concurrent agile teams of 4 to 9 people (developers, UX designers, QA, and accessibility specialists) shipping Adobe Experience Manager website projects.",
            "Co-led monthly and quarterly client reviews, ran bi-weekly sprint demos of working features, and executed functional QA testing against acceptance criteria.",
            "Mapped content schemas and validated analytics tracking for day-one reporting while tracking burndown charts, resource allocation, and engagement budgets across distributed offshore teams.",
            "Mentored junior analysts and trained client teams on new platform capabilities, authoring handoff user guides for sustained adoption."
          ]
        },
        {
          role: "Marketing Program Coordinator & Senior Service Advocate",
          company: "Kraft Lake Insurance Agency (Farmers Insurance)",
          company_context: "Corporate brokerage arm of Farmers Insurance",
          location: "Grand Rapids, MI",
          dates: "06/2015 – 09/2022",
          scope: "Early foundational hire supporting brokerage platform operations, carrier portal architecture, agent UX research, and multi-channel marketing serving ~14,000 Farmers agents.",
          highlights: [
            "Joined as an early hire supporting growth from 8 to 150 employees within three years, earning a dual promotion spanning Marketing and Technology after starting in personal lines customer service.",
            "Planned and executed print and digital campaigns for strategic accounts, contributing to 30%+ year-over-year premium growth for 6 consecutive years.",
            "Directed an internal web portal overhaul organizing underwriting guidelines and policy administration rules across 60 insurance carriers, reducing search time for customer service staff.",
            "Designed and ran a Farmers agent survey (250 responses in 3 months) to simplify the comparative rating platform interface, and drafted screen designs in Adobe InDesign and Illustrator that developers built from as specifications."
          ]
        }
      ],
      skills_groups: [
        {
          domain: "Generative AI, Evaluation & Agentic Systems",
          items: [
            "Multi-Agent Orchestration", "Agentic Workflows", "Retrieval-Augmented Generation (RAG)",
            "Controlled Prompt & Model Experiments", "LLM-as-Judge Evaluation", "Human Evaluation Programs",
            "Golden Data Sets & AI Regression Testing", "Langfuse", "LLM Observability", "Promptfoo",
            "Human-in-the-Loop (HITL) Controls", "Prompt Versioning & Objects", "Spec-Driven Development",
            "OpenAI Agent Builder", "OpenAI Realtime API", "Claude Code", "OpenAI Codex", "Ollama",
            "Vision-Language Models", "Document AI", "PaddleOCR", "Data Annotation Programs"
          ]
        },
        {
          domain: "Product Strategy, Business Analysis & Enablement",
          items: [
            "Roadmapping", "Product Strategy", "Business Systems Analysis", "Requirements Gathering",
            "Process & Value Stream Mapping", "RICE Scoring", "AI ROI & Business Cases",
            "Decision & Risk Logs", "Vendor Management & SOC 2 Evaluation", "Change Management",
            "AI Enablement & Training", "AI Champion Networks", "SOPs & Executive Presentations",
            "Quote-to-Bind Brokerage Integrations"
          ]
        },
        {
          domain: "Technical Stack, Data & Automation",
          items: [
            "Python", "SQL (MySQL, Snowflake, SQLite)", "FastAPI", "Pydantic", "Pandas", "LangChain",
            "ChromaDB", "Embeddings", "REST APIs & Webhooks", "JSON Schema Mapping",
            "Event-Driven Automation", "Zapier", "Make", "Airtable Automations", "Power Platform",
            "Power BI", "Mode", "Google Colab", "Jupyter Notebooks", "Log Parsing & ETL",
            "Zendesk", "Applied Epic", "Qualtrics"
          ]
        },
        {
          domain: "Agile Delivery & Design Collaboration",
          items: [
            "SAFe 6.0", "Scrum", "Kanban", "Hybrid Agile/Waterfall Delivery",
            "Sprint Planning & Demos", "UAT & Test Planning", "Jira", "Azure DevOps",
            "Monday.com", "Miro", "LucidChart", "Figma", "Visio", "Adobe InDesign", "Adobe Illustrator"
          ]
        }
      ],
      education: [
        {
          degree: "Master of Science (M.S.) in Artificial Intelligence",
          institution: "Grand Valley State University",
          badge: "In Progress · Exp. Dec 2029",
          details: "AI Systems Track (33 credits). Started Fall 2026. Coursework includes AI 501 (Intro to AI) and CIS 635 (Knowledge Discovery & Data Mining — Project Neon spatial risk study)."
        },
        {
          degree: "Bachelor of Arts (B.A.) in Sociology & Spanish",
          institution: "Grand Valley State University",
          badge: "Completed",
          details: "Dual major in Sociology and Spanish."
        }
      ],
      certifications: [
        { name: "Certified SAFe® Scrum Master", issuer: "Scaled Agile, Inc.", dates: "07/2023 – Present" },
        { name: "Adobe Experience Manager Certified Professional – Business Practitioner", issuer: "Adobe", dates: "04/2023 – 04/2025" },
        { name: "Advertising Foundations", issuer: "LinkedIn Learning", dates: "06/2019" }
      ],
      enablement: [
        {
          title: "AI Demo Hour (2 Company-Wide Sessions)",
          org: "Symphonic Distribution · 2026",
          summary: "Led two internal AI enablement sessions averaging ~50 staff on prompting fundamentals, context management, and Projects/GPTs; assembled a reusable library of four guides, three prompts, and a job aid."
        }
      ],
      volunteering: [
        {
          role: "Volunteer Organizer",
          org: "Grandville Avenue Arts & Humanities · 06/2021 – 06/2022",
          summary: "Enlisted and coordinated 8 Farmers Insurance volunteers to set up, run, and tear down a community event (50% of the event's volunteer team)."
        },
        {
          role: "Conference Facilitation",
          org: "Lakeshore Ethnic Diversity Alliance · 04/2015 – 04/2016",
          summary: "Facilitated discussions on diversity and stereotyping with high school students at two conferences."
        },
        {
          role: "Volunteer",
          org: "Immigration Legal Services · 02/2013 – 03/2015",
          summary: "Assisted low-income immigrants with legal intake, translated government documents from Spanish to English, and digitized files for electronic filing."
        }
      ],
      party_games: [
        {
          title: "BRB, My Cat's on Fire",
          type: "Multiplayer Party Game",
          status: "ChatGPT Sites Prototype · Netlify Deploy Pending",
          screenshot_url: null, // Drop assets/brb-screenshot.png and set path here
          screenshot_hint: "assets/brb-screenshot.png",
          description: "A chaotic multiplayer party game built on the side. Currently playable via its recorded ChatGPT Sites prototype URL while standalone Netlify deployment is being set up.",
          url: "https://brb-cat-on-fire.milkynova6.chatgpt.site",
          cta: "Open ChatGPT Sites Prototype ↗"
        },
        {
          title: "Precious Garbage",
          type: "Multiplayer Party Game",
          status: "In Progress · Pre-QA & Pre-Netlify Deploy",
          screenshot_url: null, // Drop assets/precious-garbage-screenshot.png and set path here
          screenshot_hint: "assets/precious-garbage-screenshot.png",
          description: "A second multiplayer party game currently being productionalized. Live mobile/browser QA and standalone Netlify hosting deployment are underway before public release.",
          url: null,
          cta: "In Development (Pre-QA)"
        }
      ]
    };

    /* =========================================================================
       RENDER FUNCTIONS
    ========================================================================= */
    let activeFilter = "All";
    let lastFocusedEl = null;

    function renderMarquee() {
      const track = document.getElementById("marquee-track");
      const items = [...SITE_DATA.marquee_items, ...SITE_DATA.marquee_items];
      track.innerHTML = items.map(item => `<span class="marquee-item">${item}</span>`).join("");
    }

    function renderAboutAndStats() {
      document.getElementById("about-prose").innerHTML = SITE_DATA.profile.about_paragraphs
        .map(p => `<p>${p}</p>`).join("");

      document.getElementById("stats-grid").innerHTML = SITE_DATA.key_metrics
        .map(m => `
          <div class="stat-card">
            <div class="stat-value">${m.value}</div>
            <div>
              <div class="stat-label">${m.label}</div>
              <div class="stat-note">${m.note}</div>
            </div>
          </div>
        `).join("");
    }

    function renderProjectFilters() {
      const bar = document.getElementById("project-filters");
      bar.innerHTML = SITE_DATA.project_categories.map(cat => `
        <button type="button" class="filter-tab" data-cat="${cat}" aria-pressed="${cat === activeFilter}">
          ${cat}
        </button>
      `).join("");

      bar.querySelectorAll(".filter-tab").forEach(btn => {
        btn.addEventListener("click", () => {
          activeFilter = btn.dataset.cat;
          renderProjectFilters();
          renderProjects();
        });
      });
    }

    function renderProjects() {
      const grid = document.getElementById("projects-grid");
      const list = activeFilter === "All"
        ? SITE_DATA.projects
        : SITE_DATA.projects.filter(p => p.filter_group === activeFilter);

      grid.innerHTML = list.map(p => `
        <button type="button" class="project-card" data-project-id="${p.id}">
          <div style="display: flex; flex-direction: column; gap: 14px; width: 100%;">
            <div class="project-top">
              <span class="pill pill-accent">${p.category}</span>
              <span style="font-size: 0.74rem; color: var(--ink-muted);">${p.timeframe}</span>
            </div>
            <h3>${p.title}</h3>
            <div class="project-metric-block">
              <span class="project-hero-metric">${p.hero_metric}</span>
              <span class="project-metric-sub">${p.hero_metric_sub}</span>
            </div>
            <p class="project-hook">${p.hook}</p>
          </div>
          <div class="project-footer" style="width: 100%;">
            <span style="color: var(--ink-muted);">${p.association}</span>
            <span class="project-tap-cue">Inspect Case Study →</span>
          </div>
        </button>
      `).join("");

      grid.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("click", () => openProjectModal(card.dataset.projectId, card));
      });
    }

    function openProjectModal(projectId, triggerEl) {
      const p = SITE_DATA.projects.find(item => item.id === projectId);
      if (!p) return;
      lastFocusedEl = triggerEl;

      const modal = document.getElementById("project-modal");
      document.getElementById("modal-badges").innerHTML = `
        <span class="pill pill-accent">${p.category}</span>
        <span class="pill">${p.association}</span>
        <span class="pill">${p.timeframe}</span>
      `;
      document.getElementById("modal-title").textContent = p.title;

      const linkBlock = p.url
        ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${p.url_label || "View Project ↗"}</a>`
        : `<button type="button" class="btn btn-sm" disabled>${p.url_note || "Internal / Private"}</button>`;

      document.getElementById("modal-body").innerHTML = `
        <div class="modal-section">
          <h4>Problem &amp; Context</h4>
          <p>${p.problem}</p>
        </div>
        <div class="modal-section">
          <h4>Architecture &amp; Approach</h4>
          <p>${p.architecture}</p>
        </div>
        <div class="modal-section">
          <h4>My Role</h4>
          <p>${p.role}</p>
        </div>
        <div class="modal-section">
          <h4>Measurable Outcomes</h4>
          <ul>${p.outcomes.map(o => `<li>${o}</li>`).join("")}</ul>
        </div>
        <div class="modal-section">
          <h4>Tools &amp; Stack</h4>
          <div class="pill-cloud">${p.stack.map(s => `<span class="pill">${s}</span>`).join("")}</div>
        </div>
        <div style="margin-top: 22px; padding-top: 16px; border-top: 1.5px solid var(--border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
          ${linkBlock}
          <span style="font-size: 0.74rem; color: var(--ink-muted);">Press Esc to close</span>
        </div>
      `;

      modal.hidden = false;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      document.getElementById("modal-close-btn").focus();
    }

    function closeProjectModal() {
      const modal = document.getElementById("project-modal");
      if (!modal.classList.contains("open")) return;
      modal.classList.remove("open");
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedEl) lastFocusedEl.focus();
    }

    function renderExperience() {
      document.getElementById("experience-list").innerHTML = SITE_DATA.experience.map(job => `
        <article class="exp-row">
          <div class="exp-meta">
            <span class="exp-dates">${job.dates}</span>
            <span class="exp-company">${job.company}</span>
            <span class="exp-context">${job.company_context}</span>
            <span class="exp-loc">${job.location}</span>
          </div>
          <div>
            <h3>${job.role}</h3>
            <p class="exp-scope">${job.scope}</p>
            <ul class="exp-bullets">
              ${job.highlights.map(h => `<li>${h}</li>`).join("")}
            </ul>
          </div>
        </article>
      `).join("");
    }

    function renderSkills() {
      document.getElementById("skills-grid").innerHTML = SITE_DATA.skills_groups.map(group => `
        <article class="skill-group">
          <h3>${group.domain}</h3>
          <div class="pill-cloud">
            ${group.items.map(item => `<span class="pill">${item}</span>`).join("")}
          </div>
        </article>
      `).join("");
    }

    function renderEducationAndCommunity() {
      document.getElementById("edu-grid").innerHTML = `
        <article class="edu-card">
          <h3>Education</h3>
          ${SITE_DATA.education.map(e => `
            <div class="edu-item">
              <div class="edu-item-head">
                <span class="edu-title">${e.degree}</span>
                <span class="pill pill-accent">${e.badge}</span>
              </div>
              <div class="edu-sub"><strong>${e.institution}</strong></div>
              <div class="edu-sub">${e.details}</div>
            </div>
          `).join("")}
        </article>

        <article class="edu-card">
          <h3>Certifications</h3>
          ${SITE_DATA.certifications.map(c => `
            <div class="edu-item">
              <div class="edu-item-head">
                <span class="edu-title">${c.name}</span>
                <span class="edu-sub" style="margin: 0;">${c.dates}</span>
              </div>
              <div class="edu-sub">${c.issuer}</div>
            </div>
          `).join("")}
        </article>

        <article class="edu-card">
          <h3>Internal AI Enablement</h3>
          ${SITE_DATA.enablement.map(item => `
            <div class="edu-item">
              <div class="edu-title">${item.title}</div>
              <div class="edu-sub"><strong>${item.org}</strong></div>
              <div class="edu-sub">${item.summary}</div>
            </div>
          `).join("")}
        </article>

        <article class="edu-card">
          <h3>Community &amp; Volunteering</h3>
          ${SITE_DATA.volunteering.map(v => `
            <div class="edu-item">
              <div class="edu-title">${v.role}</div>
              <div class="edu-sub"><strong>${v.org}</strong></div>
              <div class="edu-sub">${v.summary}</div>
            </div>
          `).join("")}
        </article>
      `;
    }

    function renderPartyGames() {
      document.getElementById("games-strip").innerHTML = SITE_DATA.party_games.map(g => `
        <article class="game-card">
          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${g.screenshot_url
              ? `<div style="aspect-ratio: 16 / 9; border: 2px solid var(--border); overflow: hidden;"><img src="${g.screenshot_url}" alt="${g.title} gameplay screenshot" style="width:100%;height:100%;object-fit:cover;" /></div>`
              : `<div class="game-screenshot-slot" aria-label="Screenshot placeholder for ${g.title}">
                   <span class="game-slot-label">Screenshot Preview Slot (16:9)</span>
                   <span style="font-size: 0.76rem;">Drop your game screenshot into</span>
                   <span class="game-slot-path">${g.screenshot_hint}</span>
                 </div>`
            }
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;">
              <span class="pill pill-accent">${g.type}</span>
              <span class="pill">${g.status}</span>
            </div>
            <h3>${g.title}</h3>
            <p style="margin: 0; font-size: 0.85rem; color: var(--ink-muted);">${g.description}</p>
          </div>
          <div>
            ${g.url
              ? `<a href="${g.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${g.cta}</a>`
              : `<button type="button" class="btn btn-sm" disabled>${g.cta}</button>`
            }
          </div>
        </article>
      `).join("");
    }

    /* =========================================================================
       NAVIGATION & DYNAMIC RESUME SCROLL-SPY
       "Resume" dynamically swaps to "Experience", "Skills", or "Education"
       while scrolling through those sections, and resets to "Resume" elsewhere.
    ========================================================================= */
    function initNavigation() {
      const menuBtn = document.getElementById("mobile-menu-btn");
      const drawer = document.getElementById("mobile-drawer");
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
      drawer.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });

      const navLinks = Array.from(document.querySelectorAll("#desktop-nav a"));
      const resumeLink = document.getElementById("resume-nav-link");
      const resumeSubLabels = {
        experience: "Experience",
        skills: "Skills",
        education: "Education"
      };
      const trackedIds = ["about", "projects", "experience", "skills", "education", "games", "contact"];
      const trackedEls = trackedIds.map(id => document.getElementById(id)).filter(Boolean);

      let ticking = false;
      function updateActiveNav() {
        ticking = false;
        const offset = 150;
        let currentId = null;

        for (const sec of trackedEls) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > offset) {
            currentId = sec.id;
            break;
          }
        }
        // Handle bottom-of-page Contact highlight
        if (!currentId && (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 40) {
          currentId = "contact";
        }

        const isResumeSub = currentId && Object.prototype.hasOwnProperty.call(resumeSubLabels, currentId);
        if (isResumeSub) {
          resumeLink.textContent = resumeSubLabels[currentId];
          resumeLink.setAttribute("href", `#${currentId}`);
        } else {
          resumeLink.textContent = "Resume";
          resumeLink.setAttribute("href", "#experience");
        }

        navLinks.forEach(link => {
          const key = link.dataset.section;
          const active = isResumeSub ? key === "resume" : key === currentId;
          link.classList.toggle("active", active);
        });
      }

      window.addEventListener("scroll", () => {
        if (!ticking) {
          window.requestAnimationFrame(updateActiveNav);
          ticking = true;
        }
      }, { passive: true });
      updateActiveNav();
    }

    function initContact() {
      const copyBtn = document.getElementById("copy-email-btn");
      const feedback = document.getElementById("copy-feedback");

      copyBtn.addEventListener("click", async () => {
        const email = SITE_DATA.profile.email;
        let ok = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(email);
            ok = true;
          } catch (e) {}
        }
        if (!ok) {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { ok = document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
        }
        feedback.textContent = ok ? `Copied ${email} to clipboard.` : `Email: ${email}`;
        copyBtn.textContent = ok ? "Copied!" : "Copy Email";
        setTimeout(() => { copyBtn.textContent = "Copy Email"; }, 2200);
      });

      document.getElementById("mailto-form").addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("sender-name").value.trim();
        const subject = document.getElementById("sender-subject").value.trim();
        const message = document.getElementById("sender-message").value.trim();
        const body = `Hi Andrew,\n\n${message}\n\nBest,\n${name}`;
        const href = `mailto:${SITE_DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = href;
      });
    }

    function initModalEvents() {
      const modal = document.getElementById("project-modal");
      document.getElementById("modal-close-btn").addEventListener("click", closeProjectModal);
      modal.addEventListener("click", e => {
        if (e.target === modal) closeProjectModal();
      });
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeProjectModal();
      });
    }

    document.addEventListener("DOMContentLoaded", () => {
      initNavigation();
      renderMarquee();
      renderAboutAndStats();
      renderProjectFilters();
      renderProjects();
      renderExperience();
      renderSkills();
      renderEducationAndCommunity();
      renderPartyGames();
      initContact();
      initModalEvents();
    });
