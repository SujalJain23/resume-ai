export const extractTextFromFile = async (file: File): Promise<string> => {
  const buffer = await file.arrayBuffer();
  const fileType = file.name.split('.').pop()?.toLowerCase();
  
  const formData = new FormData();
  formData.append('file', new Blob([buffer], { type: file.type }), file.name);
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to extract text');
  }
  
  const data = await response.json();
  return data.text;
};

export const cleanGeneratedResume = (text: string): string => {
  return text
    .replace(/^```\w*\n?/gm, '')
    .replace(/\n?```$/gm, '')
    .replace(/\*\*/g, '')
    .replace(/#/g, '')
    .trim();
};

export const downloadAsPDF = (text: string, filename: string = 'tailored-resume', template?: any) => {
  // Client-side dynamic import to avoid SSR issues
  import('jspdf').then(({ jsPDF }) => {
    const pdf = new jsPDF();
    const lineHeight = 6.5;
    const margin = 12;
    const pageWidth = pdf.internal.pageSize.getWidth() - margin * 2;

    // Template-based font selection
    const fontFamily = template?.fontFamily === 'serif' ? 'times' : template?.fontFamily === 'mono' ? 'courier' : 'helvetica';
    const accentColor = template?.accentColor || '#7c3aed';
    const rgb = hexToRgb(accentColor);
    const isCompact = template?.formatting?.compact || false;

    const lines = text.split('\n');
    let y = 18;
    let headerLinesProcessed = 0;

    // Determine header lines (first few lines before a section heading)
    let headerEndIndex = 0;
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i].trim();
      if (isSectionHeading(line)) {
        headerEndIndex = i;
        break;
      }
      headerEndIndex = i + 1;
    }

    pdf.setFont(fontFamily, 'normal');
    pdf.setFontSize(isCompact ? 9 : 10);

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      if (trimmedLine === '') {
        y += lineHeight / 2;
        return;
      }

      if (y > 275) {
        pdf.addPage();
        y = 18;
      }

      // Header styling
      if (index < headerEndIndex) {
        const isName = index === 0;
        pdf.setFont(fontFamily, isName ? 'bold' : 'normal');
        pdf.setFontSize(isName ? 16 : isCompact ? 9 : 10);
        pdf.setTextColor(isName ? 0 : 80, isName ? 0 : 80, isName ? 0 : 80);

        const center = template?.formatting?.headerStyle === 'centered';
        const textWidth = pdf.getTextWidth(trimmedLine);
        const x = center ? (pdf.internal.pageSize.getWidth() - textWidth) / 2 : margin;
        pdf.text(trimmedLine, x, y);

        if (isName && template?.formatting?.useBorders) {
          pdf.setDrawColor(rgb.r, rgb.g, rgb.b);
          pdf.setLineWidth(0.5);
          const lineY = y + 1;
          const lineWidth = Math.min(textWidth + 10, pageWidth);
          const lineX = center ? (pdf.internal.pageSize.getWidth() - lineWidth) / 2 : margin;
          pdf.line(lineX, lineY, lineX + lineWidth, lineY);
        }

        y += isName ? 9 : lineHeight;
        return;
      }

      // Section heading styling
      if (isSectionHeading(trimmedLine)) {
        if (y > 270) {
          pdf.addPage();
          y = 18;
        }

        pdf.setFont(fontFamily, 'bold');
        pdf.setFontSize(isCompact ? 9 : 11);

        if (template?.formatting?.sectionTitleStyle === 'uppercase') {
          pdf.setTextColor(0, 0, 0);
        } else if (template?.formatting?.sectionTitleStyle === 'colored') {
          pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        } else {
          pdf.setTextColor(0, 0, 0);
        }

        pdf.text(trimmedLine, margin, y);

        if (template?.formatting?.sectionTitleStyle === 'underlined' || template?.formatting?.useBorders) {
          pdf.setDrawColor(rgb.r, rgb.g, rgb.b);
          pdf.setLineWidth(0.3);
          const textWidth = pdf.getTextWidth(trimmedLine);
          pdf.line(margin, y + 1, margin + textWidth, y + 1);
        }

        pdf.setTextColor(0, 0, 0);
        pdf.setFont(fontFamily, 'normal');
        pdf.setFontSize(isCompact ? 9 : 10);
        y += lineHeight + 2;
        return;
      }

      // Bullet points
      if (trimmedLine.startsWith('•') || trimmedLine.startsWith('-') || trimmedLine.startsWith('→')) {
        const bulletText = trimmedLine.replace(/^[•\-→]\s*/, '');
        const bullet = template?.formatting?.bulletStyle === 'arrow' ? '→' : template?.formatting?.bulletStyle === 'dash' ? '-' : '•';
        const splitLines = pdf.splitTextToSize(`${bullet} ${bulletText}`, pageWidth - 4);

        splitLines.forEach((splitLine: string, idx: number) => {
          if (y > 280) {
            pdf.addPage();
            y = 18;
          }
          pdf.text(splitLine, idx === 0 ? margin : margin + 2, y);
          y += lineHeight;
        });
        return;
      }

      // Regular text
      pdf.setFont(fontFamily, 'normal');
      pdf.setFontSize(isCompact ? 9 : 10);
      pdf.setTextColor(0, 0, 0);

      const splitLines = pdf.splitTextToSize(trimmedLine, pageWidth);
      splitLines.forEach((splitLine: string) => {
        if (y > 280) {
          pdf.addPage();
          y = 18;
        }
        pdf.text(splitLine, margin, y);
        y += lineHeight;
      });
    });

    pdf.save(`${filename}.pdf`);
  });
};

const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : { r: 124, g: 58, b: 237 };
};

const isSectionHeading = (line: string): boolean => {
  const trimmed = line.trim();
  if (trimmed.length < 3 || trimmed.length > 40) return false;
  if (/^[A-Z][A-Z\s\/&-]+[A-Z\s]$/.test(trimmed)) return true;
  if (/^(Summary|Objective|Experience|Education|Skills|Certifications|Projects|Achievements|Leadership|Portfolio|Executive Summary|Contact|Professional)/i.test(trimmed)) return true;
  return false;
};

export const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
};

export const getScoreColor = (score: number): string => {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#f59e0b';
  return '#ef4444';
};

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));