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

export const downloadAsPDF = (text: string, filename: string = 'tailored-resume') => {
  // Client-side dynamic import to avoid SSR issues
  import('jspdf').then(({ jsPDF }) => {
    const pdf = new jsPDF();
    const lineHeight = 7;
    const margin = 10;
    const pageWidth = pdf.internal.pageSize.getWidth() - margin * 2;
    
    // Split text into lines that fit page width
    const lines = text.split('\n');
    let y = 15;
    
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    
    lines.forEach((line) => {
      if (line.trim() === '') {
        y += lineHeight / 2;
        return;
      }
      
      // Check if line is a heading (short, all caps, or contains common heading words)
      const isHeading = /^(contact|summary|objective|experience|education|skills|projects|certifications|achievements|interests)$/i.test(line.trim()) ||
        line.trim().length < 30 && line.toUpperCase() === line;
      
      if (isHeading) {
        if (y > 270) {
          pdf.addPage();
          y = 15;
        }
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(11);
        pdf.setTextColor(124, 58, 237); // purple
        pdf.text(line.trim(), margin, y);
        pdf.setTextColor(0, 0, 0);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(10);
        y += lineHeight + 2;
        
        // Add underline
        pdf.setDrawColor(124, 58, 237);
        pdf.line(margin, y - 1, margin + 50, y - 1);
        y += 2;
      } else {
        const splitLines = pdf.splitTextToSize(line.trim(), pageWidth);
        
        splitLines.forEach((splitLine: string) => {
          if (y > 280) {
            pdf.addPage();
            y = 15;
          }
          pdf.text(splitLine, margin, y);
          y += lineHeight;
        });
      }
    });
    
    pdf.save(`${filename}.pdf`);
  });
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