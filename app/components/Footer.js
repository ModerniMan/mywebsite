'use client';

import { useLang } from '@/lib/LangContext';

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="footer no-print">
      <div className="container">
        <p>
          © {year} {t.footer.by} · {t.footer.built} · {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
