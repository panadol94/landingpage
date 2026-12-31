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
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Masuk10","item":"https://masuk10.com/"},{"@type":"ListItem","position":2,"name":"Panduan statistik","item":"https://masuk10.com/panduan-statistik"}]})}} />
      <article className="max-w-2xl mx-auto leading-8 space-y-6">
        <a className="text-cyan-300 underline" href="/">Masuk10</a> / Panduan statistik
        <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">Cara baca statistik permainan dan RTP</h1>
        <p>Dua tangkap layar boleh menunjukkan kadar yang sama walaupun jumlah pusingan sangat berbeza. Sebelum membandingkan rekod yang dikongsi dalam komuniti, semak apa yang dikira dan berapa besar sampelnya.</p>
        <h2 className="text-white text-2xl font-bold">Berapa kerap sesuatu berlaku?</h2>
        <p>Dalam contoh rekaan ini, satu simbol muncul dalam 3 daripada 10 pusingan. Kadarnya ialah 3 ÷ 10 × 100 = 30%. Jika simbol itu muncul dalam 30 daripada 100 pusingan, kadarnya juga 30%.</p>
        <p>Sekarang tambah satu pusingan tanpa simbol itu pada setiap rekod. Kadar pertama turun kepada 27.3% dan kadar kedua kepada 29.7%. Perhatikan betapa besarnya kesan satu pusingan pada sampel kecil.</p>
        <h2 className="text-white text-2xl font-bold">Apa beza kekerapan dengan pulangan?</h2>
        <p>Kekerapan mengira bilangan kejadian. Untuk mengira pulangan satu sesi, bahagikan jumlah unit yang dikembalikan dengan jumlah unit yang digunakan sepanjang sesi itu. Jika 92 unit dikembalikan daripada 100 unit yang digunakan, pulangan sesi ialah 92% dan perbezaan bersih ialah −8 unit.</p>
        <p>RTP (Return to Player) teori merujuk kepada purata jangka panjang mengikut peraturan permainan. Angka 92% dalam contoh tadi hanya menerangkan satu sesi. Ia tidak menentukan hasil pusingan berikutnya.</p>
        <h2 className="text-white text-2xl font-bold">Bolehkah dua peratus dipuratakan terus?</h2>
        <p>Katakan simbol muncul dalam 5 daripada 10 pusingan pada hari pertama dan 9 daripada 90 pusingan pada hari kedua. Kadar harian ialah 50% dan 10%. Purata mudah kedua-duanya ialah 30%, tetapi kadar bagi semua pusingan ialah 14%.</p>
        <p>Untuk memahami perbezaan ini, tambah dahulu jumlah kejadian, iaitu 5 + 9 = 14. Kemudian tambah bilangan pusingan, iaitu 10 + 90 = 100. Bahagikan 14 dengan 100. Hari kedua menyumbang sembilan kali lebih banyak pusingan kepada keseluruhan rekod.</p>
        <p>Sebelum menggabungkan dua sampel, pastikan rekod pertama tidak termasuk dalam rekod kedua. Jika satu laporan merangkumi seminggu penuh, menambah laporan hari Isnin minggu itu sekali lagi akan menggandakan kiraan untuk hari Isnin.</p>
        <p><a className="text-cyan-300 underline" href="/panduan-statistik/kira-kekerapan">Cuba contoh 5 daripada 10 dan 9 daripada 90 dalam kalkulator kekerapan</a>. Anda boleh ubah nilai untuk melihat beza antara kadar setiap kumpulan dengan kadar keseluruhan.</p>
        <h2 className="text-white text-2xl font-bold">Sebelum berkongsi rekod</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Nyatakan tempoh, versi permainan dan jumlah pusingan.</li>
          <li>Masukkan keseluruhan tempoh yang dipilih, termasuk keputusan yang kurang baik.</li>
          <li>Padam nombor telefon, ID akaun dan butiran peribadi daripada tangkap layar.</li>
        </ul>
        <a className="inline-block py-3 text-cyan-300 underline" href="/">Kembali ke komuniti Masuk10</a>
        <p className="text-sm text-slate-300">Rujukan istilah RTP daripada <a href="https://www.gamblingcommission.gov.uk/licensees-and-businesses/guide/page/key-terms-relating-to-live-return-to-player-performance-monitoring-of-games" className="underline">UK Gambling Commission</a>.</p>
      </article>
    </main>
  )
}
