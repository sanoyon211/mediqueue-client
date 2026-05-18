import { HeroUIProvider } from '@heroui/react';
import './globals.css';

export const metadata = {
  title: 'MediQueue',
  description: 'Tutor Booking System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <HeroUIProvider>{children}</HeroUIProvider>
      </body>
    </html>
  );
}


