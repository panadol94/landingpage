import type { Metadata } from 'next'

const title = 'Cara Baca Statistik Permainan dan RTP | Masuk10'
const description = 'Kira kadar kekerapan dan pulangan dengan dua contoh ringkas. Semak saiz sampel dan beza antara rekod satu sesi dengan RTP teori.'
const url = 'https://masuk10.com/panduan-statistik'
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: 'article', title, description, url, siteName: 'Masuk10', locale: 'ms_MY' }
}

export default function Guide() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 px-6 py-12">
      <article className="max-w-2xl mx-auto leading-8 space-y-6">
        <a className="text-cyan-300 underline" href="/">Masuk10 Malaysia</a>
        <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">Cara baca statistik permainan dan RTP</h1>
        <p>Dua tangkap layar boleh menunjukkan kadar yang sama walaupun jumlah pusingan sangat berbeza. Sebelum membandingkan rekod yang dikongsi dalam komuniti, semak apa yang dikira dan berapa besar sampelnya.</p>
        <h2 className="text-white text-2xl font-bold">Berapa kerap sesuatu berlaku?</h2>
        <p>Dalam contoh rekaan ini, satu simbol muncul dalam 3 daripada 10 pusingan. Kadarnya ialah 3 ÷ 10 × 100 = 30%. Jika simbol itu muncul dalam 30 daripada 100 pusingan, kadarnya juga 30%.</p>
        <p>Sekarang tambah satu pusingan tanpa simbol itu pada setiap rekod. Kadar pertama turun kepada 27.3% dan kadar kedua kepada 29.7%. Perhatikan betapa besarnya kesan satu pusingan pada sampel kecil.</p>
        <h2 className="text-white text-2xl font-bold">Apa beza kekerapan dengan pulangan?</h2>
        <p>Kekerapan mengira bilangan kejadian. Untuk mengira pulangan satu sesi, bahagikan jumlah unit yang dikembalikan dengan jumlah unit yang digunakan sepanjang sesi itu. Jika 92 unit dikembalikan daripada 100 unit yang digunakan, pulangan sesi ialah 92% dan perbezaan bersih ialah −8 unit.</p>
        <p>RTP (Return to Player) teori merujuk kepada purata jangka panjang mengikut peraturan permainan. Angka 92% dalam contoh tadi hanya menerangkan satu sesi. Ia tidak menentukan hasil pusingan berikutnya.</p>
        <h2 className="text-white text-2xl font-bold">Sebelum berkongsi rekod</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Nyatakan tempoh, versi permainan dan jumlah pusingan.</li>
          <li>Masukkan keseluruhan tempoh yang dipilih, termasuk keputusan yang kurang baik.</li>
          <li>Padam nombor telefon, ID akaun dan butiran peribadi daripada tangkap layar.</li>
        </ul>
        <a className="inline-block py-3 text-cyan-300 underline" href="/">Kembali ke komuniti Masuk10</a>
      </article>
    </main>
  )
}
