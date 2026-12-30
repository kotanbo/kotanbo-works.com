import { NightScene } from 'components/night-scene';
import { GithubItems } from 'components/github-items';
import { QiitaItems } from 'components/qiita-items';
import { Works } from 'components/works';
import { SITE_OWNER } from 'constants/site';
import type { SiteData } from './site-data';

export default function Home({ repositories, posts }: SiteData) {
  return (
    <main id="main" tabIndex={-1}>
      <section id="about" className="hero" aria-labelledby="site-title">
        <NightScene />
        <img className="avatar" src={SITE_OWNER.avatarUrl} alt="" width={80} height={80} />
        <h1 id="site-title">{SITE_OWNER.name}</h1>
        <p className="hero-intro">和歌山で活動するソフトウェアエンジニア</p>
        <details className="about-details">
          <summary>自己紹介・開発について</summary>
          <div className="about-body">
            <p>和歌山で活動しているフリーランスのソフトウェアエンジニアです。</p>
            <p>
              組み込み（携帯電話）、Web
              系・業務系システム、スマホアプリ（iOS、Android）の開発に従事してきました。 最近は
              Codex や Claude Code を活用し、AWS の API Gateway、Lambda、RDS
              によるバックエンド開発と、Swift + SwiftUI や Kotlin + Jetpack Compose
              によるスマホアプリ開発を行うことが多いです。
            </p>
          </div>
        </details>
      </section>
      <Works />
      <div className="activity-grid">
        <GithubItems repositories={repositories} />
        <QiitaItems posts={posts} />
      </div>
    </main>
  );
}
