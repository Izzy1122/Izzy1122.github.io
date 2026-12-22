/* =====================================================================
   MY DETAILS: the one file to edit when your information changes.

   HOW TO EDIT
   1. Change only the words between the "quote marks".
   2. Keep the quote marks and the comma at the end of each line.
   3. Save, then upload this file again to wherever the site is hosted.
      On GitHub: open my-details.js, click the pencil, edit, then commit.
   4. Refresh the website to see the change.

   If the site shows old information after an edit, a quote mark or comma
   is probably missing here. Everything in this file is public.
   ===================================================================== */
window.MY_DETAILS = {

  // ---------- Name and contact ----------
  name: "Israel Obiomah",
  initials: "IO",
  location: "United Kingdom",
  email: "Premiumpail641@gmail.com",
  linkedin: "https://www.linkedin.com/in/israel-obiomah-6ba609253",
  github: "https://github.com/Izzy1122",

  // ---------- Homepage and CV introduction ----------
  jobTitle: "Technology Professional",
  specialisms: "Software, Data & AI",
  intro: "I build software solutions, transform data into actionable insights, and apply artificial intelligence to practical business challenges. My work spans independently developed applications, data analytics, data engineering and AI-assisted business processes.",
  motivation: "I’m ambitious and motivated to prove what I can do. I learn by building, and I’m ready to keep learning on the job, take on new challenges and earn responsibility through the quality of my work.",
  lookingFor: "I’d be glad to hear about opportunities in software, data and applied AI, especially where I can contribute, learn and grow with the team.",

  // ---------- Skills: "Heading": "list of skills" ----------
  skills: {
    "Software": "TypeScript, React, Next.js, Tailwind CSS, Python, FastAPI, Streamlit, Node.js",
    "Databases": "PostgreSQL, Supabase, SQLite, SQLAlchemy",
    "Data analytics": "Power BI, DAX, Power Query, Python, pandas, star schema modelling",
    "Data engineering": "Azure Data Factory, Data Lake Storage Gen2, Databricks, PySpark, Synapse serverless SQL, Parquet",
    "AI for business": "Content generation, prompt and brief writing, research summaries, human-reviewed workflows",
    "Business analysis": "Requirements gathering, KPI and performance analysis, risk assessment, project planning, process analysis",
    "Working tools": "Git, GitHub, SQL, pytest, ESLint, VS Code, Claude Code"
  },

  // ---------- CV page: optional sections ----------
  // A section stays hidden while it is empty. To add an entry, copy an existing
  // one, paste it below, and change the words. Put a comma between entries.
  // "details" can be one sentence, or a list of points inside [ ] brackets.
  experience: [
    { title: "Business Analyst", place: "Apparel retail business (since sold and rebranded)", dates: "Jul 2024 – Aug 2025", details: [
      "Analysed project performance data and business KPIs to identify trends, risks and opportunities, giving managers evidence for decisions.",
      "Produced reports and presentations covering findings, recommendations and project performance indicators for business stakeholders.",
      "Assessed delivery risks, rated their impact and recommended actions to reduce them.",
      "Evaluated project outcomes, sustainability impacts and organisational effectiveness through structured research and data."
    ] },
    { title: "Sole Trader: Retail, E-commerce & Courier Services", place: "Self-employed, London", dates: "Nov 2025 – Present", details: [
      "Run an independent business across retail, online sales and courier delivery, managing sales, deliveries and customer relationships from start to finish.",
      "Build data and software projects alongside the business, listed in this CV."
    ] }
  ],
  education: [
    { title: "MSc Project Management", place: "University of the West of England, Bristol", dates: "2023", details: "Modules: Leadership, Strategic Planning, Analytical Thinking, Risk Management, Stakeholder Communication." },
    { title: "BSc Computer Science", place: "Delta State University", dates: "2021", details: "" }
  ],
  certifications: [
    // { title: "Certificate name", place: "Awarded by", dates: "2026", details: "" },
  ],

  // The PDF behind the "Download PDF" button. To replace it, upload a new file
  // with the same name to the assets folder. Leave as "" to hide the button.
  cvPdf: "assets/my-cv.pdf"
};
