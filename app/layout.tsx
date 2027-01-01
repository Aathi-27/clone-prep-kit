import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Clone Prep Kit',
  description: 'A generic, clean-room UI kit, fidelity pipeline and quality gates for a 72-hour build.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer className="kit-footer">
          Generic kit, authored for the Clone Hackathon build. Not a copy of any product.
        </footer>
      </body>
    </html>
  );
}
