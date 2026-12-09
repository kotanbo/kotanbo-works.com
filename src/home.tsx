import { Gallery } from 'components/gallery';
import { GithubItems } from 'components/github-items';
import { QiitaItems } from 'components/qiita-items';
import { SITE_OWNER } from 'constants/site';
import type { SiteData } from './site-data';

export default function Home({ repositories, posts, images }: SiteData) {
  return (
    <div id="main">
      <section id="about">
        <h2>About {SITE_OWNER.name}</h2>
        <p>和歌山で活動しているフリーランスのソフトウェアエンジニアです。</p>
        <p>
          組み込み（携帯電話）、Web
          系・業務系システム、スマホアプリ（iOS、Android）の開発に従事してきました。 最近は Codex や
          Claude Code を活用し、AWS の API Gateway、Lambda、RDS によるバックエンド開発と、Swift +
          SwiftUI や Kotlin + Jetpack Compose によるスマホアプリ開発を行うことが多いです。
        </p>
      </section>
      <GithubItems repositories={repositories} />
      <QiitaItems posts={posts} />
      <section id="gallery">
        <h2>Recent Nomad</h2>
        <Gallery images={images} />
      </section>
    </div>
  );
}
