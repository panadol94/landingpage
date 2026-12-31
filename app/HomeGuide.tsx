export default function HomeGuide() {
  return (
    <section aria-labelledby="stat-guide" className="mx-auto max-w-3xl text-left text-slate-200 leading-7 space-y-4">
      <h2 id="stat-guide" className="text-2xl font-bold text-white">Cara membaca perkongsian dalam komuniti Masuk10</h2>
      <p>Apabila seseorang berkongsi tangkap layar permainan, cuba jawab satu soalan dahulu. Apakah yang sebenarnya dikira? Gambar yang menunjukkan sepuluh kejadian mungkin merangkumi satu sesi atau beberapa hari. Untuk membandingkan dua rekod, anda perlukan jumlah pemerhatian bagi setiap rekod dan tempoh yang digunakan.</p>
      <h3 className="text-xl font-bold text-white">Bilangan yang lebih besar boleh mengelirukan</h3>
      <p>Contohnya, Amir merekodkan satu simbol sebanyak 12 kali dalam 60 pusingan. Mei merekodkan simbol yang sama sebanyak 15 kali dalam 100 pusingan. Walaupun Mei nampak simbol itu lebih banyak kali, kekerapannya ialah 15% berbanding 20% dalam rekod Amir. Kedua-dua angka menerangkan apa yang sudah berlaku dalam contoh ini.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href="/panduan-statistik" className="block rounded-xl bg-white/5 p-5 border border-white/20 hover:border-cyan-300">
          <strong className="block text-cyan-300 underline underline-offset-4 mb-2">Panduan statistik permainan</strong>
          Bezakan bilangan kejadian, jumlah pulangan dan nilai RTP teori. Lihat bagaimana satu rekod boleh menghasilkan beberapa ukuran yang berbeza.
        </a>
        <a href="/panduan-statistik/kira-kekerapan" className="block rounded-xl bg-white/5 p-5 border border-white/20 hover:border-cyan-300">
          <strong className="block text-cyan-300 underline underline-offset-4 mb-2">Kalkulator kekerapan dua sampel</strong>
          Masukkan dua set angka untuk membandingkan peratus. Ubah bilangan pemerhatian dan perhatikan kesannya pada kadar setiap kumpulan.
        </a>
      </div>
      <h3 className="text-xl font-bold text-white">Apa yang patut disertakan dengan tangkap layar?</h3>
      <p>Nyatakan nama dan versi permainan, tempoh pemerhatian serta definisi satu kejadian. Jika satu simbol muncul dua kali dalam satu pusingan, adakah anda mengira dua simbol atau satu pusingan yang mengandungi simbol itu? Pilih satu kaedah dan gunakan kaedah yang sama untuk semua rekod.</p>
      <p>Contoh catatan yang mudah disemak ialah “Dalam 60 pusingan, 12 pusingan memaparkan sekurang-kurangnya satu simbol A. Semua pusingan dalam sesi ini diambil kira.” Catatan begini membolehkan pembaca mengulang kiraan dan mengenal pasti perbezaan cara mengira.</p>
      <h3 className="text-xl font-bold text-white">Bila perlu tinggalkan ruang kosong?</h3>
      <p>Jika jumlah pusingan tiada, tandakan rekod sebagai tidak lengkap. Angka sifar memberi maksud anda sudah membuat pemerhatian dan kejadian itu langsung tidak muncul. Sebelum berkongsi, tutup nombor telefon, identiti akaun dan maklumat transaksi yang kelihatan pada skrin.</p>
    </section>
  )
}
