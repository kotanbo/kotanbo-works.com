const works = [
  {
    name: '願い火',
    url: 'https://negaibi.app/',
    image: '/images/works/negaibi.jpg',
    description: (
      <>
        願いが火になる、小さな村。
        <br />
        友だちや家族との気軽なグループチャットに。
      </>
    )
  },
  {
    name: 'よせぞら',
    url: 'https://yosezora.kotanbo.workers.dev/',
    image: '/images/works/yosezora.jpg',
    description: (
      <>
        みんなの言葉を、ひとつの空に。
        <br />
        イベントや集まりで、参加者みんなが想いや感想を共有する場所に。
      </>
    )
  },
  {
    name: 'バドミントン大会 対戦表作成',
    url: 'https://badminton-draw.kotanbo.workers.dev/',
    image: '/images/works/badminton-draw.jpg',
    description:
      '参加者の名簿から対戦表とタイムテーブルを作成する、バドミントン大会の運営ツールです。'
  }
];

export function Works() {
  return (
    <section id="works" aria-labelledby="works-title">
      <h2 id="works-title">Works</h2>
      <div className="works-grid">
        {works.map((work) => (
          <article className="work-card" key={work.url}>
            <a href={work.url} target="_blank" rel="noopener noreferrer">
              <img
                src={work.image}
                alt={`${work.name} の画面`}
                width={1280}
                height={720}
                loading="lazy"
              />
              <div className="work-card-body">
                <h3>{work.name}</h3>
                <p>{work.description}</p>
                <span className="work-card-link">
                  サービスを見る <span aria-hidden="true">↗</span>
                  <span className="work-card-sr-only">（新しいタブで開きます）</span>
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
