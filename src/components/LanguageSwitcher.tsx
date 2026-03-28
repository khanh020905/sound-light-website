'use client';

import { usePathname, useRouter } from '../i18n/routing';
import { useLocale } from 'next-intl';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex gap-2 text-xs font-bold tracking-widest uppercase items-center">
      <button 
        onClick={() => switchLocale('vi')}
        className={`transition-colors ${locale === 'vi' ? 'text-[--color-primary]' : 'text-slate-400 hover:text-slate-900'}`}
      >
        VN
      </button>
      <span className="text-slate-300">|</span>
      <button 
        onClick={() => switchLocale('en')}
        className={`transition-colors ${locale === 'en' ? 'text-[--color-primary]' : 'text-slate-400 hover:text-slate-900'}`}
      >
        EN
      </button>
    </div>
  );
}
