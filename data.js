/* ============================================
   HYPERZEN — Global Dynamic Database Engine
   Holds default state and hooks local storage.
   Supports instant serverless syncing.
   ============================================ */

const defaultHyperzenData = {
  services: [
    {
      id: "srv-1",
      number: "01",
      icon: "blue",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a5af5" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
      title: "AI Automation",
      description: "Automate repetitive tasks, optimize workflows, and improve business efficiency through intelligent automation systems.",
      details: ["Workflow Automation", "CRM & Lead Management", "Business Process Automation (BPA)", "Custom AI Agents", "Intelligent Workflows"]
    },
    {
      id: "srv-2",
      number: "02",
      icon: "cyan",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00b4ff" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>`,
      title: "Generative AI Development",
      description: "Build advanced AI solutions using OpenAI, Claude, Gemini, or open-source LLMs tailored to your business needs.",
      details: ["Custom AI Assistants & Copilots", "Generative AI App Development", "Custom GPTs & LLM Integration", "Retrieval-Augmented Generation (RAG)", "Multi-Agent AI Systems"]
    },
    {
      id: "srv-3",
      number: "03",
      icon: "purple",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c5ce7" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="9" x2="15" y2="15"/><style>.line-custom{stroke-dasharray: 4}</style><path d="M17 3v18M7 3v18M3 17h18M3 7h18" stroke="#7c5ce7" stroke-width="0.5" class="line-custom"/></svg>`,
      title: "Machine Learning Solutions",
      description: "Leverage the power of data with custom machine learning models that provide predictive insights and business intelligence.",
      details: ["Predictive Analytics & Forecasting", "Recommendation Engines", "Customer Behavior Insights", "Classification & Regression Models", "Business Intelligence (BI) Dashboards"]
    },
    {
      id: "srv-4",
      number: "04",
      icon: "green",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c864" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
      title: "AI Chatbot Development",
      description: "Build intelligent chatbots for your website, WhatsApp, or Telegram to automate customer support and lead generation.",
      details: ["Support Automation Chatbots", "WhatsApp & Telegram AI Bots", "Multilingual Conversational AI", "Lead Qualification Systems", "Voice-Enabled Assistants"]
    },
    {
      id: "srv-5",
      number: "05",
      icon: "pink",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      title: "Web Application Development",
      description: "Create high-performance, secure, and scalable web applications designed to deliver outstanding user experiences.",
      details: ["Custom SaaS Platform Development", "Enterprise Web Solutions (ERP/CRM)", "Custom Business Portals & Admin Dashboards", "Full-Stack Web App Development", "E-Commerce Solutions"]
    },
    {
      id: "srv-6",
      number: "06",
      icon: "blue",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a5af5" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
      title: "Mobile App Development",
      description: "Build feature-rich, high-performance mobile apps for iOS and Android platforms with beautiful designs.",
      details: ["iOS & Android App Development", "Cross-Platform Mobile Apps (Flutter)", "Startup MVP Mobile Apps", "Enterprise Mobile Solutions", "Offline-First Mobile Apps"]
    },
    {
      id: "srv-7",
      number: "07",
      icon: "cyan",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00b4ff" stroke-width="2"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/><path d="M12 6V18"/><path d="M6 12H18"/></svg>`,
      title: "UI/UX Design",
      description: "Design stunning, user-centered digital interfaces that improve engagement, usability, and brand perception.",
      details: ["Product Strategy & Wireframing", "High-Fidelity UI/UX Design", "Interactive Prototypes", "Custom Design Systems", "Dashboard & Mobile UI Design"]
    },
    {
      id: "srv-8",
      number: "08",
      icon: "purple",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c5ce7" stroke-width="2"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
      title: "Graphic Design",
      description: "Build a strong, memorable brand identity with professional graphic design services tailored to your market.",
      details: ["Logo & Brand Identity Design", "Marketing & Advertising Collateral", "Social Media Graphics & Templates", "Business Presentation Design", "Custom Brochures & Flyers"]
    },
    {
      id: "srv-9",
      number: "09",
      icon: "green",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00c864" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
      title: "Video Editing",
      description: "Tell your story with high-impact, engaging videos created for promotional, educational, or corporate purposes.",
      details: ["Promotional & Explainer Videos", "Corporate Brand Videos", "Social Media Reels & TikToks", "Motion Graphics & Visual Effects", "Video Demo & Tutorials"]
    },
    {
      id: "srv-10",
      number: "10",
      icon: "pink",
      svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff6b6b" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
      title: "SEO & AI Visibility",
      description: "Optimize your digital presence to rank higher on Google and optimize for AI search engines like Perplexity, ChatGPT, and Gemini.",
      details: ["Technical SEO & Site Audits", "Local SEO Optimization", "AI Search Engine Optimization (GEO/AEO)", "High-Quality Content Optimization", "Search Console & Analytics Tracking"]
    }
  ],
  solutions: [
    {
      id: "sol-1",
      icon: "🤖",
      title: "AI Agents",
      latency: "12ms",
      metric: "98.2%",
      metricLabel: "SUCCESS",
      status: "AUTONOMOUS",
      description: "Autonomous systems designed to execute complex multi-step tasks, conduct deep internet research, and manage operations with minimal human intervention.",
      features: ["Task Orchestration", "Multi-Agent Collaboration", "Continuous Learning", "Self-Correction Logic", "API & Tool Integration", "Advanced Reasoning"]
    },
    {
      id: "sol-2",
      icon: "🧑‍✈️",
      title: "AI Copilots",
      latency: "2ms",
      metric: "4.5h/day",
      metricLabel: "SAVINGS",
      status: "ON-DEMAND",
      description: "Intelligent digital copilots that work side-by-side with your employees, providing real-time recommendations, procedural guidance, and automated drafting.",
      features: ["Contextual Suggestions", "Code & Content Completion", "Multi-turn Explanations", "Domain-Specific Knowledge", "High Security Guardrails", "Workflow Acceleration"]
    },
    {
      id: "sol-3",
      icon: "💬",
      title: "Enterprise AI Chatbots",
      latency: "1ms",
      metric: "82%",
      metricLabel: "RESOLUTION",
      status: "ONLINE",
      description: "High-performance, secure multilingual customer support systems capable of resolving up to 80% of support tickets automatically in the background.",
      features: ["Multi-Channel Deployments", "Secure CRM Integrations", "Automatic Agent Handover", "Strict Data Privacy", "Conversational Analytics", "Sentiment Detection"]
    },
    {
      id: "sol-4",
      icon: "📈",
      title: "Predictive Analytics",
      latency: "REAL-TIME",
      metric: "96.4%",
      metricLabel: "ACCURACY",
      status: "ACTIVE",
      description: "Machine learning models that analyze historical and real-time event streams to forecast business trends, optimize logistics, and prevent customer churn.",
      features: ["Accurate Trend Forecasting", "Anomaly & Fraud Detection", "Customer Churn Prevention", "Inventory Optimization", "High Performance Processing", "Decisions Intelligence"]
    },
    {
      id: "sol-5",
      icon: "📚",
      title: "AI Knowledge Bases",
      latency: "15ms",
      metric: "1M+ DOCS",
      metricLabel: "INDEXED",
      status: "SYNCHRONIZED",
      description: "Centralized generative knowledge bases built on your private documentation, allowing employees to run semantic searches and retrieve structured facts instantly.",
      features: ["Semantic Deep Search", "Retrieval-Augmented Gen (RAG)", "Granular Access-Control", "Multi-Source Document Sync", "Source Citation Tracking", "Enterprise Scaling"]
    },
    {
      id: "sol-6",
      icon: "👁️",
      title: "Computer Vision",
      latency: "60",
      metric: "99.9%",
      metricLabel: "PRECISION",
      status: "MONITORING",
      description: "AI-driven visual processing systems to automate industrial quality control inspections, catalog metadata tagging, and facility safety monitoring.",
      features: ["Real-time Object Detection", "Precision Quality Inspection", "Advanced Face Recognition", "Optical Character Recognition", "Low-latency Cloud/Edge Sync", "Automated Catalog Tagging"]
    },
    {
      id: "sol-7",
      icon: "🎙️",
      title: "Voice AI",
      latency: "80ms",
      metric: "45+",
      metricLabel: "DIALECTS",
      status: "ACTIVE",
      description: "Ultra-realistic conversational voice bots designed for automated phone support, interactive voice response (IVR) flows, and high-accuracy transcribing.",
      features: ["Natural Speech Synthesis", "Interactive Voice Response (IVR)", "Multi-dialect Recognition", "Real-time Transcription", "Low-latency API Sync", "Call Quality Analysis"]
    },
    {
      id: "sol-8",
      icon: "🎨",
      title: "Generative AI Applications",
      latency: "10x FASTER",
      metric: "DYNAMIC",
      metricLabel: "TONALITY",
      status: "COMPILING",
      description: "Custom generative applications optimized for automatic high-quality marketing copy, deep competitor research reports, and creative design outlines.",
      features: ["Automated Content Copywriting", "Deep Competitor Research", "Dynamic UI Layouts Drafts", "Multi-Format Files Export", "Fine-tuned Tone Matching", "Direct Editor integrations"]
    }
  ],
  products: [
    {
      id: "prd-1",
      tag: "AI & Customer Support",
      title: "AI Customer Support Platform",
      description: "A next-gen customer desk utilizing generative AI agents for automatic incoming ticket routing, contextual response drafts, multilingual handling, and dynamic real-time team dashboards.",
      metricVal1: "80%",
      metricLabel1: "Faster Responses",
      metricPct1: 80,
      metricVal2: "65%",
      metricLabel2: "Auto-Resolution",
      metricPct2: 65
    },
    {
      id: "prd-2",
      tag: "Enterprise Software",
      title: "Smart ERP System",
      description: "Unified enterprise planning portal designed with custom, modular applications tracking active projects schedules, automated attendance tracking, detailed financial books, payroll, and interactive business reporting.",
      metricVal1: "95%",
      metricLabel1: "Admin Time Saved",
      metricPct1: 95,
      metricVal2: "40%",
      metricLabel2: "Higher Productivity",
      metricPct2: 40
    },
    {
      id: "prd-3",
      tag: "HR Tech",
      title: "AI Resume Builder",
      description: "Consumer SaaS enabling high-accuracy generative resume compilation, custom cover letter drafting, live resume ATS scoring optimization, and tailored interview prep prompts based on target profiles.",
      metricVal1: "3x",
      metricLabel1: "Higher Hire Rates",
      metricPct1: 75,
      metricVal2: "98%",
      metricLabel2: "User Satisfaction",
      metricPct2: 98
    },
    {
      id: "prd-4",
      tag: "Sales Automation",
      title: "CRM Automation Platform",
      description: "Strategic sales ecosystem built with lead qualification scoring, instant email tracking indicators, auto-scheduling calendars, and predictive pipeline revenue forecasting.",
      metricVal1: "50%",
      metricLabel1: "Faster Sales Cycles",
      metricPct1: 50,
      metricVal2: "35%",
      metricLabel2: "Conversion Growth",
      metricPct2: 35
    },
    {
      id: "prd-5",
      tag: "Operations",
      title: "Logistics Tracking Platform",
      description: "Fleet coordination dashboard with real-time GPS asset tracking, automatic route distance optimizations, traffic anomaly adjustments, and immediate SMS dispatch ETA notifications.",
      metricVal1: "20%",
      metricLabel1: "Fuel Costs Saved",
      metricPct1: 20,
      metricVal2: "99%",
      metricLabel2: "On-Time Deliveries",
      metricPct2: 99
    },
    {
      id: "prd-6",
      tag: "MarTech",
      title: "AI Marketing Assistant",
      description: "Multi-channel command center orchestrating marketing content generation, dynamic target segment matching, social scheduler posts, and predictive campaign ROI analytics.",
      metricVal1: "70%",
      metricLabel1: "Faster Campaigns",
      metricPct1: 70,
      metricVal2: "4.5x",
      metricLabel2: "Ad ROI Increase",
      metricPct2: 90
    },
    {
      id: "prd-7",
      tag: "Cloud Infrastructure",
      title: "Enterprise SaaS Dashboard",
      description: "Scalable cloud-native analytics dashboard supporting high-velocity multi-tenant data streaming, custom graphical visualization widgets, role access control, and complete end-to-end data encryption.",
      metricVal1: "99.99%",
      metricLabel1: "Platform Uptime",
      metricPct1: 99,
      metricVal2: "10M+",
      metricLabel2: "Data Points Indexed",
      metricPct2: 85
    }
  ],
  events: [
    {
      id: "evt-1",
      title: "Hyperzen Dynamic Events Platform",
      date: "2026-10-15",
      time: "10:00 AM",
      location: "Main Auditorium",
      description: "This is a placeholder for your dynamic events system. You can add, edit, or remove university events seamlessly from the Admin Dashboard Panel!"
    }
  ]
};

// Cloud Sync Configuration Block
// Register a free account on jsonbin.io, create a private bin with your data,
// set enabled: true, and paste your Bin ID and API Key below to sync globally across Vercel!
const HYPERZEN_CLOUD_CONFIG = {
  enabled: false, // Set to true to enable global cloud updates
  binId: "YOUR_JSONBIN_BIN_ID",
  apiKey: "YOUR_JSONBIN_API_KEY"
};

// Data Helper Functions
const HyperzenDB = {
  // Read database state from local cache instantly
  getData: function () {
    const raw = localStorage.getItem("hyperzen_db");
    if (!raw) {
      localStorage.setItem("hyperzen_db", JSON.stringify(defaultHyperzenData));
      return defaultHyperzenData;
    }
    try {
      return JSON.parse(raw);
    } catch (e) {
      console.error("Failed to parse database state, falling back to defaults", e);
      return defaultHyperzenData;
    }
  },

  // Save database state asynchronously to both LocalStorage and Cloud DB
  saveData: async function (data) {
    localStorage.setItem("hyperzen_db", JSON.stringify(data));
    
    if (!HYPERZEN_CLOUD_CONFIG.enabled) {
      return false; // Local cache written successfully, cloud inactive
    }

    try {
      const url = `https://api.jsonbin.io/v3/b/${HYPERZEN_CLOUD_CONFIG.binId}`;
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': HYPERZEN_CLOUD_CONFIG.apiKey
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error("Cloud DB sync failed with status: " + response.status);
      }
      console.log("Published globally!");
      return true; // Successfully written to cloud DB
    } catch (e) {
      console.warn("Cloud DB sync deferred (local copy preserved):", e);
      return false;
    }
  },

  // Stale-While-Revalidate Cloud Revalidation
  syncCloud: function (callback) {
    if (!HYPERZEN_CLOUD_CONFIG.enabled) return;

    const url = `https://api.jsonbin.io/v3/b/${HYPERZEN_CLOUD_CONFIG.binId}/latest`;
    fetch(url, {
      headers: {
        "X-Master-Key": HYPERZEN_CLOUD_CONFIG.apiKey
      }
    })
    .then(res => {
      if (!res.ok) throw new Error("Cloud DB read failed");
      return res.json();
    })
    .then(payload => {
      const cloudData = payload.record;
      if (cloudData) {
        const localRaw = localStorage.getItem("hyperzen_db");
        // Only trigger update if server data is structurally different
        if (JSON.stringify(cloudData) !== localRaw) {
          localStorage.setItem("hyperzen_db", JSON.stringify(cloudData));
          if (callback) {
            callback(cloudData);
          }
          // Notify main.js to re-initialize hover tilts and scroll reveals
          document.dispatchEvent(new CustomEvent('hyperzen-rebound'));
        }
      }
    })
    .catch(err => console.warn("Cloud DB revalidation deferred:", err));
  },

  // Reset database back to default state
  resetToDefault: async function () {
    localStorage.setItem("hyperzen_db", JSON.stringify(defaultHyperzenData));
    if (HYPERZEN_CLOUD_CONFIG.enabled) {
      await this.saveData(defaultHyperzenData);
    }
  }
};
