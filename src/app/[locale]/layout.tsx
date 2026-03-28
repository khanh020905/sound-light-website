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

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const p = await params;
  const locale = p.locale;

  return {
    title: 'SOUND.LITE | Cho Thuê Âm Thanh Ánh Sáng Cao Cấp',
    description: 'SOUND.LITE chuyên cung cấp dịch vụ cho thuê thiết bị âm thanh, ánh sáng cao cấp phục vụ sự kiện, đám cưới, và concert chuyên nghiệp. Uy tín từ 2018.',
    keywords: ['cho thuê âm thanh', 'ánh sáng sân khấu', 'thiết bị sự kiện', 'thuê loa đài', 'dàn âm thanh đám cưới', 'sound.lite', 'hệ thống ánh sáng'],
    openGraph: {
      title: 'SOUND.LITE | Đỉnh Cao Âm Thanh & Ánh Sáng',
      description: 'Mang đến trải nghiệm âm thanh sống động và hệ thống ánh sáng chuyên nghiệp cho mọi sự kiện đẳng cấp.',
      siteName: 'SOUND.LITE',
      locale: locale === 'vi' ? 'vi_VN' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'SOUND.LITE | Cho Thuê Âm Thanh Ánh Sáng Cao Cấp',
      description: 'Dịch vụ cung cấp thiết bị âm thanh, ánh sáng sự kiện chuyên nghiệp và đẳng cấp.',
    }
  };
}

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
