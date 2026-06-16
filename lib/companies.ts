export interface Company {
  id: string;
  name: string;
  industry: string;
  format: string;
  preferredSections: string[];
  keywords: string[];
  tips: string[];
}

export const companies: Company[] = [
  // IT Services
  {
    id: "infosys",
    name: "Infosys",
    industry: "IT Services",
    format: "Single column, clean, 1-2 pages, simple fonts (Arial/Calibri), no colors",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Java", "Python", "SQL", "Agile", "Scrum", "Cloud", "Client Management", "Digital Transformation"],
    tips: ["Focus on projects and client deliverables", "Include GPA if above 7.5", "Quantify achievements with numbers"]
  },
  {
    id: "tcs",
    name: "TCS",
    industry: "IT Services",
    format: "Simple, single column, ATS-friendly, 1 page for freshers, 2 for experienced",
    preferredSections: ["Contact", "Career Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["TCS", "Java", "Spring Boot", "SQL", "Oracle", "Agile", "Automation", "Testing"],
    tips: ["Use simple bullet points", "Avoid tables and graphics", "Highlight team projects"]
  },
  {
    id: "hcl",
    name: "HCL",
    industry: "IT Services",
    format: "Simple, single column, 1-2 pages, focus on technical skills",
    preferredSections: ["Contact", "Career Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["Java", "SQL", "Cloud", "Infrastructure", "DevOps", "Automation", "ITIL", "Support"],
    tips: ["List technical skills clearly", "Include projects with tech stack", "Avoid over-formatting"]
  },
  {
    id: "wipro",
    name: "Wipro",
    industry: "IT Services",
    format: "ATS-friendly, 1-2 pages, no tables or graphics",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Java", "Python", "AWS", "Testing", "Agile", "Automation", "Mainframe", "Cloud"],
    tips: ["Use standard section headings", "Keep bullets concise", "Highlight certifications"]
  },
  {
    id: "tech-mahindra",
    name: "Tech Mahindra",
    industry: "IT Services",
    format: "Simple, ATS-friendly, 1-2 pages",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Telecom", "Java", "Python", "Cloud", "Agile", "Testing", "Automation", "5G"],
    tips: ["Highlight telecom/tech domain experience", "Use action verbs", "Keep formatting simple"]
  },
  {
    id: "lti",
    name: "LTI (Larsen & Toubro Infotech)",
    industry: "IT Services",
    format: "Clean, professional, 1-2 pages",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Java", "Python", "Cloud", "Data Analytics", "AI", "Automation", "DevOps"],
    tips: ["Focus on digital and cloud projects", "Include certifications", "Quantify business impact"]
  },
  {
    id: "mindtree",
    name: "Mindtree",
    industry: "IT Services",
    format: "Modern, clean, 1-2 pages",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Java", "Python", "Cloud", "Agile", "Digital", "Automation", "AI"],
    tips: ["Highlight digital transformation work", "Show coding/problem-solving skills", "Keep it concise"]
  },
  {
    id: "mphasis",
    name: "Mphasis",
    industry: "IT Services",
    format: "ATS-friendly, 1-2 pages, no graphics",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["Java", "Python", "Cloud", "Banking", "Finance", "Automation", "Testing"],
    tips: ["Highlight BFSI domain experience", "List technical skills clearly", "Keep bullets short"]
  },
  {
    id: "cognizant",
    name: "Cognizant",
    industry: "IT Services",
    format: "Clean, ATS-friendly, 1-2 pages, professional",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Java", "Python", "Cloud", "Healthcare", "Banking", "Agile", "Automation"],
    tips: ["Highlight domain expertise", "Use metrics in achievements", "Keep formatting simple"]
  },
  {
    id: "genpact",
    name: "Genpact",
    industry: "IT Services / BPO",
    format: "Simple, ATS-friendly, 1-2 pages",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Process", "Automation", "Analytics", "Finance", "Operations", "Python", "SQL"],
    tips: ["Highlight process improvement", "Show analytical skills", "Use business metrics"]
  },

  // Consulting
  {
    id: "accenture",
    name: "Accenture",
    industry: "Consulting",
    format: "Modern but ATS-friendly, 1-2 pages, consulting language",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Consulting", "Strategy", "Digital", "Technology", "Operations", "AI", "Cloud", "SAP"],
    tips: ["Highlight cross-functional teamwork", "Use consulting-style language", "Show results, not just tasks"]
  },
  {
    id: "capgemini",
    name: "Capgemini",
    industry: "IT Consulting",
    format: "Clean, ATS-friendly, 1-2 pages, consulting-friendly language",
    preferredSections: ["Contact", "Professional Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Consulting", "SAP", "Oracle", "Cloud", "Agile", "Digital", "Transformation", "Client"],
    tips: ["Emphasize client-facing experience", "Include consulting or internship work", "Keep format simple"]
  },
  {
    id: "deloitte",
    name: "Deloitte",
    industry: "Consulting",
    format: "Professional, 1 page, concise, impact-focused",
    preferredSections: ["Contact", "Education", "Experience", "Skills", "Certifications"],
    keywords: ["Consulting", "Audit", "Tax", "Risk", "Analytics", "Strategy", "Finance"],
    tips: ["Focus on measurable impact", "Leadership experience", "Keep it to 1 page"]
  },
  {
    id: "kpmg",
    name: "KPMG",
    industry: "Consulting / Audit",
    format: "Formal, conservative, 1 page",
    preferredSections: ["Contact", "Education", "Experience", "Skills", "Certifications"],
    keywords: ["Audit", "Risk", "Compliance", "Finance", "Analytics", "Accounting", "Excel"],
    tips: ["Highlight analytical skills", "Include relevant certifications", "Formal tone"]
  },
  {
    id: "ey",
    name: "EY (Ernst & Young)",
    industry: "Consulting / Audit",
    format: "Professional, 1-2 pages, clear structure",
    preferredSections: ["Contact", "Education", "Experience", "Skills", "Certifications"],
    keywords: ["Audit", "Tax", "Advisory", "Consulting", "Finance", "Analytics", "Risk"],
    tips: ["Show client-facing skills", "Highlight certifications like CA/CPA", "Use numbers"]
  },
  {
    id: "pwc",
    name: "PwC",
    industry: "Consulting / Audit",
    format: "Conservative, 1 page, professional",
    preferredSections: ["Contact", "Education", "Experience", "Skills", "Certifications"],
    keywords: ["Audit", "Consulting", "Finance", "Risk", "Analytics", "Strategy"],
    tips: ["Focus on leadership and teamwork", "Keep to 1 page", "Highlight certifications"]
  },
  {
    id: "ibm",
    name: "IBM",
    industry: "Tech / Consulting",
    format: "Professional, 1-2 pages, tech-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["AI", "Cloud", "Watson", "Java", "Python", "Data Science", "Blockchain", "Automation"],
    tips: ["Highlight AI/Cloud projects", "Show innovation", "Use technical keywords"]
  },

  // Finance / Banking
  {
    id: "jpmorgan",
    name: "JP Morgan",
    industry: "Finance",
    format: "Professional, conservative, 1 page, black text, no graphics",
    preferredSections: ["Contact", "Education", "Experience", "Skills", "Certifications"],
    keywords: ["Finance", "Risk Analysis", "Python", "SQL", "Excel", "Data Analysis", "Modeling", "Java"],
    tips: ["Highlight finance/analytics projects", "Use strong action verbs", "Keep it concise and formal"]
  },
  {
    id: "goldman-sachs",
    name: "Goldman Sachs",
    industry: "Finance / Investment Banking",
    format: "Very conservative, 1 page, highly formal",
    preferredSections: ["Contact", "Education", "Experience", "Skills"],
    keywords: ["Investment Banking", "Finance", "Modeling", "Valuation", "Python", "SQL", "Excel"],
    tips: ["Emphasize academic excellence", "Quantify achievements", "No fluff"]
  },
  {
    id: "morgan-stanley",
    name: "Morgan Stanley",
    industry: "Finance",
    format: "Professional, 1 page, finance-focused",
    preferredSections: ["Contact", "Education", "Experience", "Skills", "Certifications"],
    keywords: ["Finance", "Investment", "Risk", "Python", "SQL", "Excel", "Modeling"],
    tips: ["Highlight finance internships", "Use metrics", "Keep formal"]
  },
  {
    id: "hdfc-bank",
    name: "HDFC Bank",
    industry: "Banking",
    format: "Simple, professional, 1-2 pages",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Banking", "Finance", "Sales", "Customer Service", "Operations", "Analytics", "Excel"],
    tips: ["Highlight customer-facing skills", "Show sales numbers", "Keep it simple"]
  },
  {
    id: "icici-bank",
    name: "ICICI Bank",
    industry: "Banking",
    format: "ATS-friendly, 1-2 pages, professional",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Banking", "Finance", "Sales", "Operations", "Analytics", "Customer Service", "Excel"],
    tips: ["Highlight retail banking experience", "Show targets achieved", "Use action verbs"]
  },
  {
    id: "axis-bank",
    name: "Axis Bank",
    industry: "Banking",
    format: "Clean, 1-2 pages, professional",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Banking", "Finance", "Sales", "Operations", "Customer Service", "Analytics"],
    tips: ["Focus on sales and service", "Quantify achievements", "Keep formatting clean"]
  },
  {
    id: "sbi",
    name: "State Bank of India",
    industry: "Banking",
    format: "Formal, simple, 1-2 pages",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Banking", "Finance", "Government", "Operations", "Customer Service", "Sales"],
    tips: ["Keep it formal and simple", "Highlight government exam scores if any", "Show stability"]
  },

  // Tech Giants
  {
    id: "amazon",
    name: "Amazon",
    industry: "E-commerce / Tech",
    format: "1-2 pages, STAR method for bullets, leadership principles focus",
    preferredSections: ["Contact", "Summary", "Experience", "Projects", "Education", "Skills"],
    keywords: ["AWS", "Leadership", "Customer Obsession", "Scalability", "Distributed Systems", "Java", "Python"],
    tips: ["Use Amazon Leadership Principles", "Quantify impact with metrics", "Show ownership and bias for action"]
  },
  {
    id: "google",
    name: "Google",
    industry: "Tech",
    format: "Clean, 1 page, strong project focus, no fluff",
    preferredSections: ["Contact", "Education", "Experience", "Projects", "Technical Skills"],
    keywords: ["Go", "Python", "Machine Learning", "Algorithms", "Data Structures", "Cloud", "Distributed Systems"],
    tips: ["Focus on coding projects", "Include GitHub links", "Highlight problem-solving skills"]
  },
  {
    id: "microsoft",
    name: "Microsoft",
    industry: "Tech",
    format: "Professional, 1-2 pages, balanced technical and soft skills",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Azure", "C#", "NET", "Cloud", "DevOps", "Agile", "AI", "Machine Learning"],
    tips: ["Highlight Microsoft technologies", "Show collaboration and growth mindset", "Use metrics in experience"]
  },
  {
    id: "flipkart",
    name: "Flipkart",
    industry: "E-commerce / Tech",
    format: "Modern, 1-2 pages, tech and product-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Java", "Python", "Microservices", "Cloud", "Data Analytics", "Product", "Scalability"],
    tips: ["Highlight e-commerce/tech scale", "Show product sense", "Use metrics"]
  },
  {
    id: "swiggy",
    name: "Swiggy",
    industry: "Food Tech",
    format: "Modern, 1-2 pages, startup-friendly",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Java", "Python", "Mobile", "Data Analytics", "Operations", "Cloud", "Microservices"],
    tips: ["Show startup energy", "Highlight operations/tech experience", "Use numbers"]
  },
  {
    id: "zomato",
    name: "Zomato",
    industry: "Food Tech",
    format: "Modern, 1-2 pages, product-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Product", "Data Analytics", "Mobile", "Python", "SQL", "Growth", "Operations"],
    tips: ["Highlight product/growth mindset", "Use metrics", "Show impact on users"]
  },
  {
    id: "ola",
    name: "Ola",
    industry: "Mobility Tech",
    format: "Modern, 1-2 pages, tech-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Java", "Python", "Mobile", "Maps", "Data Analytics", "Cloud", "Microservices"],
    tips: ["Highlight mobility/tech experience", "Show problem-solving", "Use metrics"]
  },
  {
    id: "paytm",
    name: "Paytm",
    industry: "Fintech",
    format: "Modern, 1-2 pages, fintech-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Fintech", "Payments", "Java", "Python", "Mobile", "Cloud", "Data Analytics"],
    tips: ["Highlight fintech/payments experience", "Show security awareness", "Use numbers"]
  },
  {
    id: "phonepe",
    name: "PhonePe",
    industry: "Fintech",
    format: "Modern, 1-2 pages, payments-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Fintech", "Payments", "Java", "Python", "Mobile", "Cloud", "UPI"],
    tips: ["Highlight UPI/payments experience", "Show system design skills", "Use metrics"]
  },
  {
    id: "byjus",
    name: "Byju's",
    industry: "EdTech",
    format: "Modern, 1-2 pages, education-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["EdTech", "Content", "Mobile", "Data Analytics", "Sales", "Operations"],
    tips: ["Highlight education/content experience", "Show sales/operations if relevant", "Keep modern"]
  },
  {
    id: "unacademy",
    name: "Unacademy",
    industry: "EdTech",
    format: "Modern, 1-2 pages, startup-friendly",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["EdTech", "Content", "Mobile", "Data Analytics", "Growth", "Product"],
    tips: ["Show growth/product mindset", "Highlight content/tech skills", "Use metrics"]
  },
  {
    id: "freshworks",
    name: "Freshworks",
    industry: "SaaS / Tech",
    format: "Modern, 1-2 pages, SaaS-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["SaaS", "Java", "Python", "Cloud", "Customer Success", "Product", "Sales"],
    tips: ["Highlight SaaS experience", "Show customer-centric mindset", "Use metrics"]
  },
  {
    id: "zoho",
    name: "Zoho",
    industry: "SaaS / Tech",
    format: "Clean, 1-2 pages, product-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["SaaS", "Java", "Python", "Product", "Cloud", "Full Stack", "Mobile"],
    tips: ["Highlight product engineering", "Show full-stack skills", "Keep it simple"]
  },

  // Product / Auto / Manufacturing
  {
    id: "tata-motors",
    name: "Tata Motors",
    industry: "Automotive",
    format: "Formal, 1-2 pages, engineering-focused",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["Automotive", "Mechanical", "Electrical", "Design", "Manufacturing", "CATIA", "AutoCAD"],
    tips: ["Highlight engineering projects", "Include CAD/tools", "Show practical experience"]
  },
  {
    id: "mahindra",
    name: "Mahindra & Mahindra",
    industry: "Automotive / Manufacturing",
    format: "Formal, 1-2 pages, professional",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Automotive", "Manufacturing", "Operations", "Supply Chain", "Quality", "Mechanical"],
    tips: ["Highlight manufacturing/operations", "Show leadership", "Use metrics"]
  },
  {
    id: "reliance",
    name: "Reliance Industries",
    industry: "Conglomerate",
    format: "Formal, 1-2 pages, professional",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Operations", "Project Management", "Engineering", "Finance", "Sales", "Strategy"],
    tips: ["Show scale of work", "Highlight domain expertise", "Use formal tone"]
  },
  {
    id: "adani",
    name: "Adani Group",
    industry: "Infrastructure / Conglomerate",
    format: "Formal, 1-2 pages, professional",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Infrastructure", "Operations", "Project Management", "Engineering", "Finance", "Logistics"],
    tips: ["Highlight project management", "Show large-scale operations", "Use formal tone"]
  },
  {
    id: "larsen-toubro",
    name: "Larsen & Toubro",
    industry: "Construction / Engineering",
    format: "Formal, 1-2 pages, engineering-focused",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["Construction", "Engineering", "Project Management", "Civil", "Mechanical", "Electrical"],
    tips: ["Highlight project experience", "Include engineering tools", "Show site/project management"]
  },
  {
    id: "bharat-petroleum",
    name: "Bharat Petroleum",
    industry: "Oil & Gas / PSU",
    format: "Formal, simple, 1-2 pages",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Oil & Gas", "Operations", "Engineering", "Safety", "PSU", "Mechanical", "Electrical"],
    tips: ["Keep it formal", "Highlight safety/operations", "Show technical skills"]
  },
  {
    id: "ongc",
    name: "ONGC",
    industry: "Oil & Gas / PSU",
    format: "Formal, simple, 1-2 pages",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["Oil & Gas", "Petroleum", "Engineering", "Geology", "PSU", "Safety", "Operations"],
    tips: ["Keep it formal and simple", "Highlight technical/domain knowledge", "Show GATE scores if any"]
  },
  {
    id: "ntpc",
    name: "NTPC",
    industry: "Power / PSU",
    format: "Formal, simple, 1-2 pages",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Technical Skills", "Projects"],
    keywords: ["Power", "Electrical", "Mechanical", "Operations", "PSU", "Safety", "Engineering"],
    tips: ["Keep formal", "Highlight power sector knowledge", "Show technical skills"]
  },

  // Telecom
  {
    id: "airtel",
    name: "Airtel",
    industry: "Telecom",
    format: "Modern, 1-2 pages, professional",
    preferredSections: ["Contact", "Objective", "Experience", "Education", "Skills", "Certifications"],
    keywords: ["Telecom", "Network", "Sales", "Customer Service", "Operations", "Analytics"],
    tips: ["Highlight telecom/network knowledge", "Show sales/customer service", "Use metrics"]
  },
  {
    id: "jio",
    name: "Reliance Jio",
    industry: "Telecom",
    format: "Modern, 1-2 pages, tech-focused",
    preferredSections: ["Contact", "Summary", "Experience", "Education", "Skills", "Projects"],
    keywords: ["Telecom", "Network", "5G", "Data Analytics", "Cloud", "Sales", "Operations"],
    tips: ["Highlight telecom/tech experience", "Show digital skills", "Use numbers"]
  }
];

export const getCompanyById = (id: string): Company | undefined => {
  return companies.find(c => c.id === id);
};

export const companyOptions = companies.map(c => ({
  value: c.id,
  label: c.name
}));