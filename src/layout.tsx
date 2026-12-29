import { SITE_OWNER } from 'constants/site';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        本文へ移動
      </a>
      <header className="site-header">
        <a className="site-brand" href="#about">
          {SITE_OWNER.name}
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#about">About</a>
          <a href="#works">Works</a>
          <a href="#github">GitHub</a>
          <a href="#qiita">Qiita</a>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <a href={SITE_OWNER.contactUrl}>
          お問い合わせ <span aria-hidden="true">↗</span>
        </a>
        <small>© {SITE_OWNER.name}</small>
      </footer>
    </>
  );
}
