
import './globals.css';
import { Geist } from 'next/font/google';
import Providers from '@/providers/Providers';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';


const geistSans = Geist({
  subsets: ['latin'],
});

export const metadata = {
  title: 'MediQueue',
  description: 'Tutor Booking System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={geistSans.className}>
        <Providers>
        <Navbar/>
          <main className='container mx-auto'>
            {children}
          </main>
        <Footer/>
        </Providers>
      </body>
    </html>
  );
}



