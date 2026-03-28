import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import '../globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Footer from '@/components/Footer';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'vietnamese'],
});

export const metadata: Metadata = {
  title: 'SOUND.LITE | Equipment Rental',
};

export default async function LocaleLayout(
   props: { children: React.ReactNode, params: Promise<{ locale: string }> }
) {
  const params = await props.params;

  const { locale } = params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${outfit.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900">
        <NextIntlClientProvider messages={messages}>
          {props.children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
