import type { Metadata } from 'next'
import HomeGuide from './HomeGuide'
import HomeClient from './HomeClient'

export const metadata: Metadata = {
  title: 'Masuk10 Malaysia | Komuniti dan Panduan Strategi Gaming',
  description: 'Kenali komuniti Masuk10 Malaysia dan cara membaca statistik permainan. Fahami beza antara rekod sesi, pengalaman ahli dan kebarangkalian.',
  alternates: { canonical: 'https://masuk10.com/' },
  openGraph: {
    type: 'website', locale: 'ms_MY', siteName: 'Masuk10',
    url: 'https://masuk10.com/', title: 'Masuk10 Malaysia | Komuniti dan Panduan Strategi Gaming', description: 'Kenali komuniti Masuk10 Malaysia dan cara membaca statistik permainan. Fahami beza antara rekod sesi, pengalaman ahli dan kebarangkalian.'
  },
  twitter: { card: 'summary', title: 'Masuk10 Malaysia | Komuniti dan Panduan Strategi Gaming', description: 'Kenali komuniti Masuk10 Malaysia dan cara membaca statistik permainan. Fahami beza antara rekod sesi, pengalaman ahli dan kebarangkalian.' }
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":"https://masuk10.com/#website","name":"Masuk10","url":"https://masuk10.com/","inLanguage":"ms-MY"},{"@type":"WebPage","name":"Masuk10 Malaysia | Komuniti dan Panduan Strategi Gaming","description":"Kenali komuniti Masuk10 Malaysia dan cara membaca statistik permainan. Fahami beza antara rekod sesi, pengalaman ahli dan kebarangkalian.","url":"https://masuk10.com/","inLanguage":"ms-MY","isPartOf":{"@id":"https://masuk10.com/#website"}}]})}} />
      <HomeClient guide={<HomeGuide />}>
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-6">
        <div className="max-w-2xl text-center text-white">
          <h1 className="text-4xl font-bold">Masuk10 Malaysia</h1>
          <p className="mt-4 text-xl">Komuniti strategi gaming dan panduan membaca statistik permainan</p>
          <p className="mt-4 text-gray-300">Ahli Masuk10 berkongsi pengalaman bermain dan cara menilai rekod sesi. Semak jumlah pusingan, tempoh rekod dan sumber angka sebelum membandingkan dua keputusan.</p>
          <a className="inline-block mt-6 text-cyan-300 underline" href="/panduan-statistik">Panduan membaca statistik permainan</a>
        </div>
      </main>
      <div className="bg-slate-900 px-6 py-12"><HomeGuide /></div>
      </HomeClient>
    </>
  )
}
