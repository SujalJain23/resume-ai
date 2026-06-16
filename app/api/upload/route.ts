import { NextRequest, NextResponse } from 'next/server';

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: 'File size exceeds 5MB limit' }, { status: 400 });
    }

    const fileName = file.name.toLowerCase();
    const extension = fileName.split('.').pop() || '';
    const allowedTypes = ['pdf', 'docx', 'doc', 'txt', 'png', 'jpg', 'jpeg'];

    if (!allowedTypes.includes(extension)) {
      return NextResponse.json(
        { error: 'Invalid file type. Allowed: PDF, DOCX, DOC, TXT, PNG, JPG' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    let text = '';

    if (extension === 'txt') {
      text = new TextDecoder().decode(bytes);
    } else if (extension === 'pdf') {
      // Use dynamic import to avoid issues
      try {
        const pdfParse = await import('pdf-parse');
        const buffer = Buffer.from(bytes);
        const parsed = await pdfParse.default(buffer);
        text = parsed.text || '';
      } catch (err) {
        console.error('PDF parse error:', err);
        text = 'Could not extract text from PDF. Please paste text manually.';
      }
    } else if (extension === 'docx' || extension === 'doc') {
      try {
        const mammoth = await import('mammoth');
        const result = await mammoth.extractRawText({ buffer: Buffer.from(bytes) });
        text = result.value || '';
      } catch (err) {
        console.error('DOCX parse error:', err);
        text = 'Could not extract text from DOCX. Please paste text manually.';
      }
    } else if (['png', 'jpg', 'jpeg'].includes(extension)) {
      text = 'Image files detected. Please paste the text manually, or use an OCR tool first.';
    }

    return NextResponse.json({
      text: text.trim(),
      fileName: file.name,
      fileSize: file.size,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process file. Please try again or paste text manually.' },
      { status: 500 }
    );
  }
}