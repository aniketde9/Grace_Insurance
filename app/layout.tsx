import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Grace Insurance | Bespoke Risk Management',
  description: 'Data-driven, manual underwriting for Texas families and businesses.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* Global Grainy Noise Overlay */}
        <div 
          className="pointer-events-none fixed inset-0 z-[100] h-full w-full opacity-[0.03]" 
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
        ></div>
        {children}
        <script
          src="https://www.conversailabs.com/conversalabs-widget.js"
          data-agent-id="25f9f15b-080f-4e87-969e-6b28aef6628d"
          data-api-key="0506f06ac35aafae0e31249e24f9ab82d688752d95c9bc908a461072780ee694"
          data-api-url="https://voice-ai-server-762279639608.asia-south1.run.app"
          data-button-text="Book Demo"
          async
        ></script>
      </body>
    </html>
  );
}
