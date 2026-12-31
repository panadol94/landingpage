import type { Metadata } from 'next'
import RateCalculator from './RateCalculator'

const title = 'Kalkulator Kekerapan dan Saiz Sampel | Masuk10'
const description = 'Kira peratus kekerapan dua kumpulan dan lihat kesan satu pemerhatian baharu. Belajar membandingkan sampel besar dan kecil dengan contoh Masuk10.'
const url = 'https://masuk10.com/panduan-statistik/kira-kekerapan'
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: 'website', title, description, url, siteName: 'Masuk10', locale: 'ms_MY' }
}

export default function Rates() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 px-5 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Masuk10","item":"https://masuk10.com/"},{"@type":"ListItem","position":2,"name":"Panduan statistik","item":"https://masuk10.com/panduan-statistik"},{"@type":"ListItem","position":3,"name":"Kalkulator kekerapan","item":"https://masuk10.com/panduan-statistik/kira-kekerapan"}]})}} />
      <article className="max-w-2xl mx-auto leading-8 space-y-6">
        <nav aria-label="Lokasi halaman" className="text-sm text-cyan-300"><a href="/" className="underline">Masuk10</a> / <a href="/panduan-statistik" className="underline">Panduan statistik</a> / Kira kekerapan</nav>
        <h1 className="text-white text-4xl font-bold leading-tight">Kalkulator kekerapan dua sampel</h1>
        <p>Gunakan kalkulator ini untuk membandingkan dua kumpulan pemerhatian. Anda hanya perlu tahu bilangan kejadian dan jumlah pemerhatian dalam setiap kumpulan. Kiraan dibuat dalam pelayar anda. Tak perlu masukkan nama atau butiran akaun.</p>
        <RateCalculator />
        <h2 className="text-white text-2xl font-bold">Cara mengisi empat ruang</h2>
        <p>Andaikan anda sedang menyemak berapa kerap satu simbol muncul. Setiap pusingan dikira sebagai satu pemerhatian. Jika simbol itu muncul dua kali dalam pusingan yang sama, kira pusingan tersebut sekali sahaja. Ruang pertama merekodkan bilangan pusingan dengan simbol itu. Ruang kedua ialah bilangan semua pusingan yang diperiksa.</p>
        <p>Ulangi langkah itu untuk sampel B menggunakan takrif yang sama. Pastikan kedua-dua sampel meliputi tempoh berasingan. Jika kedua-duanya mengandungi pemerhatian yang sama, sebahagian data akan dikira dua kali.</p>
        <h2 className="text-white text-2xl font-bold">Mengapa dua jawapan berbeza?</h2>
        <p>Contoh asal mempunyai 5 kejadian dalam 10 pemerhatian bagi A dan 9 dalam 90 bagi B. Untuk mengetahui kadar keseluruhan, campur semua kejadian dan bahagi dengan jumlah pemerhatian. Hasilnya ialah 14 daripada 100, iaitu 14%.</p>
        <p>Untuk memberi kedua-dua kumpulan kepentingan yang sama, kira purata kadar A dan B. Separuh daripada jumlah 50% dan 10% ialah 30%. Gunakan ukuran ini jika soalan anda berkaitan purata antara dua kumpulan. Gunakan kadar gabungan jika soalan anda merangkumi setiap pemerhatian.</p>
        <h2 className="text-white text-2xl font-bold">Cuba tambah satu pemerhatian</h2>
        <p>Masukkan 3 dan 10 untuk A, kemudian 30 dan 100 untuk B. Kedua-duanya menghasilkan 30%. Kekalkan bilangan kejadian dan tukar jumlah pemerhatian kepada 11 dan 101. Perubahan kadar A lebih besar kerana setiap pemerhatian menyumbang bahagian yang lebih besar dalam sampel kecil.</p>
        <p>Kekerapan merujuk kepada kejadian dalam data yang anda masukkan. Ia tidak mengukur pulangan wang atau meramalkan pusingan akan datang. Untuk contoh lain, baca <a className="underline text-cyan-300" href="/panduan-statistik">perbezaan kekerapan dan RTP</a>.</p>
      </article>
    </main>
  )
}
