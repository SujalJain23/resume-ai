export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  category: 'ats' | 'modern' | 'creative' | 'executive';
  layout: 'single-column' | 'two-column' | 'timeline';
  accentColor: string;
  fontFamily: 'sans' | 'serif' | 'mono';
  sectionOrder: string[];
  formatting: {
    headerStyle: 'centered' | 'left-aligned' | 'two-column';
    sectionTitleStyle: 'bold' | 'uppercase' | 'underlined' | 'colored';
    bulletStyle: 'standard' | 'arrow' | 'dash';
    useBorders: boolean;
    usePhoto: boolean;
    compact: boolean;
  };
  instructions: string;
}

export const resumeTemplates: ResumeTemplate[] = [
  {
    id: 'ats-classic',
    name: 'ATS Classic',
    description: 'Single column, clean, ATS-optimized. Best for most companies.',
    category: 'ats',
    layout: 'single-column',
    accentColor: '#000000',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Education', 'Skills', 'Certifications', 'Projects'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'uppercase',
      bulletStyle: 'standard',
      useBorders: false,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a single-column layout with clean formatting. No tables, graphics, or colors. Section headings in UPPERCASE. Standard bullet points. Max 1-2 pages.',
  },
  {
    id: 'modern-professional',
    name: 'Modern Professional',
    description: 'Clean layout with subtle color accents. Good for tech and business roles.',
    category: 'modern',
    layout: 'single-column',
    accentColor: '#2563eb',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Skills', 'Education', 'Certifications', 'Projects'],
    formatting: {
      headerStyle: 'centered',
      sectionTitleStyle: 'colored',
      bulletStyle: 'standard',
      useBorders: true,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a modern single-column layout with subtle blue accents for section headings. Clean white background, black text. Professional and readable. No tables or graphics.',
  },
  {
    id: 'minimal-clean',
    name: 'Minimal Clean',
    description: 'Ultra-simple, lots of white space. Ideal for freshers and clean look.',
    category: 'ats',
    layout: 'single-column',
    accentColor: '#333333',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Objective', 'Education', 'Skills', 'Experience', 'Projects'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'bold',
      bulletStyle: 'dash',
      useBorders: false,
      usePhoto: false,
      compact: true,
    },
    instructions: 'Use a minimal layout with lots of white space. Simple bold section headings. Dash-style bullet points. No colors. Clean and easy to scan.',
  },
  {
    id: 'polished-achievements',
    name: 'Polished Achievements',
    description: 'Focus on measurable results. Great for sales, marketing, and business roles.',
    category: 'modern',
    layout: 'single-column',
    accentColor: '#059669',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Achievements', 'Skills', 'Education'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'underlined',
      bulletStyle: 'standard',
      useBorders: true,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a polished layout with underlined section headings. Focus on quantifiable achievements and metrics. Subtle green accent. Professional and results-oriented.',
  },
  {
    id: 'timeline',
    name: 'Timeline',
    description: 'Reverse-chronological with clear career progression. Good for experienced professionals.',
    category: 'modern',
    layout: 'single-column',
    accentColor: '#4f46e5',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Education', 'Skills', 'Certifications'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'colored',
      bulletStyle: 'standard',
      useBorders: false,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a timeline-style reverse-chronological layout. Experience entries with clear dates and company names. Indigo accent color for headings. Clean progression.',
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'Sophisticated layout with subtle header. Good for consulting and client-facing roles.',
    category: 'executive',
    layout: 'single-column',
    accentColor: '#7c3aed',
    fontFamily: 'serif',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Education', 'Skills', 'Certifications', 'Projects'],
    formatting: {
      headerStyle: 'centered',
      sectionTitleStyle: 'uppercase',
      bulletStyle: 'standard',
      useBorders: true,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use an elegant single-column layout with a centered header and serif font. Purple accent for section dividers. Sophisticated and formal. No tables or graphics.',
  },
  {
    id: 'executive',
    name: 'Executive',
    description: 'Formal, conservative layout. Best for senior management and leadership roles.',
    category: 'executive',
    layout: 'single-column',
    accentColor: '#1f2937',
    fontFamily: 'serif',
    sectionOrder: ['Contact', 'Executive Summary', 'Leadership Experience', 'Education', 'Board Positions', 'Skills'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'uppercase',
      bulletStyle: 'standard',
      useBorders: false,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a formal executive layout with serif font. Section headings in uppercase. Focus on leadership, strategy, and high-level impact. Conservative and authoritative.',
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold header with subtle color. For design, marketing, and creative roles.',
    category: 'creative',
    layout: 'single-column',
    accentColor: '#db2777',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Portfolio', 'Skills', 'Education'],
    formatting: {
      headerStyle: 'centered',
      sectionTitleStyle: 'colored',
      bulletStyle: 'standard',
      useBorders: true,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a creative single-column layout with a bold header and pink accent color. Add portfolio/projects section. Still ATS-friendly with no tables or graphics.',
  },
  {
    id: 'two-column-elegant',
    name: 'Two Column Elegant',
    description: 'Two-column layout with highlights on the side. For experienced professionals.',
    category: 'modern',
    layout: 'two-column',
    accentColor: '#0891b2',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Skills', 'Education', 'Certifications', 'Achievements'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'colored',
      bulletStyle: 'standard',
      useBorders: false,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a two-column layout with main content on the left and highlights/skills on the right. Cyan accent color. Keep it ATS-friendly with clear section headings.',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    description: 'Bold, modern layout with clear sections. For dynamic roles and startups.',
    category: 'modern',
    layout: 'single-column',
    accentColor: '#ea580c',
    fontFamily: 'sans',
    sectionOrder: ['Contact', 'Summary', 'Experience', 'Skills', 'Education', 'Projects'],
    formatting: {
      headerStyle: 'left-aligned',
      sectionTitleStyle: 'colored',
      bulletStyle: 'standard',
      useBorders: true,
      usePhoto: false,
      compact: false,
    },
    instructions: 'Use a contemporary single-column layout with orange accent color for headings. Bold section headers and clear spacing. Modern and dynamic.',
  },
];

export const getTemplateById = (id: string): ResumeTemplate | undefined => {
  return resumeTemplates.find(t => t.id === id);
};

export const defaultTemplate = resumeTemplates[0]; // ATS Classic
