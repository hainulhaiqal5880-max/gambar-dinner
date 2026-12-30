# DAPOBIEHA — video promo bakso 30 saat

1080×1920, 30 fps, untuk TikTok, Instagram Reels dan Facebook Reels.

| Fail | Guna |
|---|---|
| `dapobieha-bakso-30s-sambal.mp4` | Versi disyorkan: Scene 2 "TENGOK SAMBAL DIA…", sepadan dengan gambar |
| `dapobieha-bakso-30s-kuah.mp4` | Versi teks asal: Scene 2 "TENGOK KUAH DIA…" |
| `cover.jpg` | Gambar cover dengan tajuk video |

Dibina daripada dua gambar produk sebenar dengan `./build-foto.sh`. Gambar asal tiada kuah dituang atau sudu mengangkat bakso,
jadi Scene 2 dan 4 guna close-up. Kalau ada klip video nanti, ikut panduan di bawah.

## Kalau nak naik taraf dengan klip video

| Fail dalam `footage/` | Masa | Rakam apa | Panjang minimum |
|---|---|---|---|
| `scene1` | 0–4 s | Close-up semangkuk bakso, kamera gerak perlahan ke depan | 5 s |
| `scene2` | 4–9 s | Kuah panas dituang, rakam 120 fps untuk slow motion | 6 s |
| `scene3` | 9–16 s | Bakso dari dekat, sudut 45°, nampak tekstur | 8 s |
| `scene4` | 16–23 s | Sudu angkat sebiji bakso, biar kuah menitis | 8 s |
| `scene5` | 23–30 s | Hidangan penuh, mangkuk di tengah | 8 s |

Terima `.mp4 .mov .jpg .jpeg .png`. Gambar pun boleh: ia diberi gerakan zoom perlahan. Scene yang tiada fail akan meminjam fail lain.

Tips rakam: telefon menegak, 4K jika ada, lap lensa, cahaya tingkap dari sisi atau belakang (wap lebih nampak), latar gelap dan kemas.
Letak makanan di **separuh bawah** bingkai, sebab teks duduk di bahagian atas. Untuk `scene5`, hanya bahagian tengah klip dipakai di atas maklumat order.

## Bina video

    ./build.sh                          # hasil: dapobieha-bakso-30s.mp4
    START2=1.5 SLOW2=0.5 ./build.sh     # scene 2 mula pada 1.5 s, kelajuan separuh

Perlu ffmpeg, Node dan Playwright (Chromium). `build-foto.sh` juga perlu Python dengan OpenCV.

## Caption cadangan

> AMARAN! TENGOK BAKSO NI BOLEH BUAT KORANG LAPAR! 🤤
>
> 📲 WhatsApp order: 014-588 1817
> 🗓️ Open order: Ahad – Rabu
> 🛵 COD: Setiap Khamis
>
> Tag kawan yang hantu bakso 👇
>
> #DAPOBIEHA #bakso #baksosedap #makanansedap #foodtiktokmalaysia

## Nota

- Logo rasmi (`logo-asal.jpg`) hanya dipotong bulat dan dibesarkan menjadi `logo.png`, tidak dilukis semula. Fail asal kecil (591×420); versi lebih besar akan nampak lebih tajam.
- Warna: coklat `#5a3828` dan krim `#faf2e7` dari logo, merah sambal `#c93a12`, kuning `#ffcf6b`. Font: Anton dan Montserrat (lesen dalam `fonts/`).
- Muzik `audio/music.mp3` dijana dengan ElevenLabs Music, instrumental, 30 s. Semak terma pelan anda sebelum guna untuk iklan berbayar.
- Pembetulan warna sangat ringan sahaja, supaya bakso kekal seperti produk sebenar.
