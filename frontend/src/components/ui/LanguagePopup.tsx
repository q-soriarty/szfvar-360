import { useState, useEffect, useRef, useCallback } from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGES } from '@/lib/i18n';
import { useI18n } from '@/lib/i18n-context';

export function LanguagePopup() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  // ESC bezárás
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  // Kívülre kattintás bezárja
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    // Egy frame késleltetéssel, hogy a megnyitó kattintás ne zárja be rögtön
    const raf = requestAnimationFrame(() => {
      document.addEventListener('mousedown', handleClick);
    });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousedown', handleClick);
    };
  }, [open]);

  const selectLocale = useCallback(
    (code: typeof locale) => {
      setLocale(code);
      setOpen(false);
    },
    [setLocale],
  );

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={toggle}
        className={`flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-xl backdrop-blur-sm border transition-all duration-200 cursor-pointer ${
          open
            ? 'bg-accent/20 border-accent/50 text-accent'
            : 'bg-card/85 border-accent/20 text-accent hover:bg-accent/15 hover:border-accent/40'
        }`}
        title={t('btn_language')}
        aria-label={t('btn_language')}
        aria-expanded={open}
      >
        <Globe size={18} />
      </button>

      {open && (
        <div
          ref={panelRef}
          className="absolute top-0 right-full mr-2 min-w-[160px] bg-card/95 backdrop-blur-md border border-accent/20 rounded-xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-right-2 duration-150"
        >
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => selectLocale(lang.code)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-150 cursor-pointer ${
                lang.code === locale
                  ? 'bg-accent/15 text-accent font-medium'
                  : 'text-text hover:bg-accent/10 hover:text-accent'
              }`}
            >
              <span className="text-base leading-none">{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
