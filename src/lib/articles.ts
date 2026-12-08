// Editorial articles under /clanky/<slug>/ (since 8. 12. 2026). Each article is its own page in src/pages/clanky/; this list feeds the
// /clanky/ index, the sitemap and the article layout. Dates are ISO (yyyy-mm-dd), photos are asset ids from src/data/assets.json.
export interface Article {
  slug: string;
  h1: string;
  /** <title>, keep it under 60 characters (the layout adds the site name). */
  title: string;
  description: string;
  lead: string;
  date: string;
  asset: string;
}

export const ARTICLES: Article[] = [
  {
    slug: 'korejska-kuchyne-z-k-dramat',
    h1: 'Korejská kuchyně z K-dramat: 6 jídel, která uvaříš doma',
    title: 'Korejská kuchyně z K-dramat: 6 jídel na doma',
    description: 'Tteokbokki, kimbap, ramyun, smažené kuře, bibimbap a kimchi jjigae: jídla, která znáš ze seriálů, s recepty, časy a tipy, kde sehnat suroviny.',
    lead: 'Hrdinka jí v noci ramyun z pokličky, kamarádi se smějí nad pálivými válečky u stánku a nikdo nikdy nevaří víc než deset minut. Na obrazovce to vypadá snadno. Doma taky, když víš, co koupit.',
    date: '2026-12-08',
    asset: 'article-korejska-kuchyne',
  },
  {
    slug: 'peceni-cukrovi-s-detmi',
    h1: 'Pečení cukroví s dětmi: recepty, nářadí a jak to přežít bez stresu',
    title: 'Pečení cukroví s dětmi: recepty a tipy',
    description: 'Které cukroví péct s dětmi podle věku, jak rozdělit práci, jaké nářadí se hodí a jak péct bezpečně. Recepty s časy a plán na jedno odpoledne.',
    lead: 'Mouka na podlaze, těsto na stropě a v plechovce sedm perníčků, které nikdo nedokáže pojmenovat. Pečení cukroví s dětmi je chaos. Dobrý chaos, když si ho naplánuješ.',
    date: '2026-12-08',
    asset: 'article-peceni-cukrovi-s-detmi',
  },
];

export const articlePath = (a: Article) => `/clanky/${a.slug}/`;
export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug)!;
