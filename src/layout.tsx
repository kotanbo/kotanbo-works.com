import { SITE_OWNER } from 'constants/site';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header id="header">
        <div className="inner">
          <a href="#" className="image avatar">
            <img src={SITE_OWNER.avatarUrl} alt={SITE_OWNER.name} width={100} height={100} />
          </a>
          <h1>
            <strong>{SITE_OWNER.name}</strong>
          </h1>
        </div>
        <div id="footer">
          <div className="inner">
            <ul className="icons">
              <li>
                <a href={SITE_OWNER.githubUrl} className="icon fa-github">
                  <span className="label">GitHub</span>
                </a>
              </li>
              <li>
                <a href={SITE_OWNER.contactUrl} className="icon fa-envelope-o">
                  <span className="label">Contact</span>
                </a>
              </li>
            </ul>
            <ul className="copyright">
              <li>
                Design: <a href="http://html5up.net">HTML5 UP</a>
              </li>
            </ul>
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
