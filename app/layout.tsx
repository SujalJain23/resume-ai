import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Resume AI - ATS-Optimized Resumes for Indian Companies',
  description: 'Tailor your resume for Indian companies like Infosys, TCS, Amazon, Google, JP Morgan. Get ATS score and download PDF.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-dark-primary text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}