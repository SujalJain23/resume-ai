import { Company } from './companies';
import { ResumeTemplate } from './resumeTemplates';

export const buildResumePrompt = (jd: string, resume: string, company: Company, template?: ResumeTemplate): string => {
  const templateInstructions = template
    ? `
SELECTED TEMPLATE: ${template.name}
Template Layout: ${template.layout}
Template Font Style: ${template.fontFamily}
Section Order: ${template.sectionOrder.join(', ')}
Template Formatting Rules:
- Header style: ${template.formatting.headerStyle}
- Section title style: ${template.formatting.sectionTitleStyle}
- Bullet style: ${template.formatting.bulletStyle}
- Use borders: ${template.formatting.useBorders}
- Compact layout: ${template.formatting.compact}
- ${template.instructions}
`
    : '';

  return `
You are an expert resume writer specializing in Indian job applications for ${company.name}.

JOB DESCRIPTION:
${jd}

ORIGINAL RESUME:
${resume}

COMPANY PREFERENCES FOR ${company.name}:
- Format: ${company.format}
- Preferred Sections: ${company.preferredSections.join(', ')}
- Important Keywords for ${company.name}: ${company.keywords.join(', ')}
- Tips: ${company.tips.join('. ')}
${templateInstructions}
TASK:
Rewrite the original resume to specifically match the job description and ${company.name}'s expected format. Follow these rules:

1. Keep the resume ATS-friendly (no tables, no graphics, simple bullet points, standard fonts).
2. Use the most important keywords from the job description naturally.
3. Prioritize relevant experience and projects over irrelevant ones.
4. Follow the company format: ${company.format}.
5. Use strong action verbs and quantifiable achievements where possible.
6. For freshers, keep it 1 page. For experienced professionals, max 2 pages.
7. Include these sections in order: ${template ? template.sectionOrder.join(', ') : company.preferredSections.join(', ')}.
8. Make sure the summary/objective directly addresses the job role.
9. Do not add fake skills or experiences that don't exist in the original resume.
10. Return ONLY the formatted resume text, with clear section headings. No markdown, no explanation, no extra commentary.
`;
};

export const buildATSAnalysisPrompt = (resume: string, jd: string): string => {
  return `
You are an ATS (Applicant Tracking System) expert. Analyze the following resume against the job description and return a strict JSON response only.

RESUME:
${resume}

JOB DESCRIPTION:
${jd}

Analyze and return JSON with this exact structure:
{
  "score": number between 0 and 100,
  "keywordMatch": number between 0 and 100,
  "sectionStructure": number between 0 and 100,
  "formatting": number between 0 and 100,
  "length": number between 0 and 100,
  "issues": [
    {
      "type": "critical" | "warning" | "info",
      "title": "Short issue title",
      "description": "Detailed explanation",
      "fix": "Actionable suggestion to fix"
    }
  ],
  "matchedKeywords": ["keyword1", "keyword2"],
  "missingKeywords": ["missing1", "missing2"],
  "overusedKeywords": ["overused1"],
  "suggestions": ["suggestion 1", "suggestion 2"]
}

Rules for scoring:
- Score: Overall ATS compatibility (0-100)
- KeywordMatch: Percentage of JD keywords present in resume
- SectionStructure: Are all standard sections present? (Contact, Summary, Experience, Education, Skills)
- Formatting: No tables, no images, simple fonts, ATS-friendly
- Length: Ideal 1 page for fresher, 2 pages for experienced

Return ONLY valid JSON. No markdown, no explanation, no extra text.
`;
};

export const buildKeywordExtractionPrompt = (text: string): string => {
  return `
Extract the top 15 most important keywords from the following job description or resume. 
Focus on: technical skills, tools, soft skills, certifications, and role-specific terms.

TEXT:
${text}

Return ONLY a comma-separated list of keywords. No other text.
`;
};

export const buildCoverLetterPrompt = (jd: string, resume: string, companyName: string): string => {
  return `
You are an expert cover letter writer for job applications in India.

JOB DESCRIPTION:
${jd}

APPLICANT RESUME:
${resume}

COMPANY: ${companyName}

TASK:
Write a compelling, professional cover letter for the above job. Follow these rules:

1. Keep it to 3-4 paragraphs (250-400 words).
2. Reference 2-3 specific requirements from the job description.
3. Match the tone to the company and role.
4. Show enthusiasm and why the applicant is a good fit.
5. Mention relevant skills and experience from the resume.
6. Do not invent fake experience or qualifications.
7. End with a professional call to action.
8. Use a modern, confident tone suitable for Indian job market.
9. Return ONLY the cover letter text, no markdown, no extra commentary.

Format:
[Applicant Name]
[Applicant Email]
[Date]

Hiring Manager
${companyName}

Dear Hiring Manager,

[Body paragraphs]

Sincerely,
[Applicant Name]
`;
};