// apps/web/app/layout.jsx
import ThemeRegistry from '@/src/theme/ThemeRegistry';
import './global.css';

export const metadata = {
  title: 'Zapier-killer',
  description: 'Automation platform'
};

export default function RootLayout({ children }) {
  // Must default-export a React component
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
