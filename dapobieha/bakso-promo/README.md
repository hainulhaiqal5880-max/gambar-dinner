# DAPOBIEHA — video promo bakso 30 saat

1080×1920, 30 fps, untuk TikTok, Instagram Reels dan Facebook Reels.

**Status:** teks, end card, muzik dan editing siap. Menunggu gambar/video bakso sebenar.
`preview-tanpa-footage.mp4` ialah pratonton susunan sahaja, bukan untuk dipos.

## Klip yang diperlukan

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

Perlu ffmpeg, Node dan Playwright (Chromium).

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

- DAPOBIEHA ditulis sebagai teks biasa, tiada logo direka. Kalau ada logo rasmi, ia boleh menggantikan teks itu.
- Warna: merah `#c8231c`, krim `#fff3de`, kuning `#ffc247`, coklat gelap `#1a0d08`. Font: Anton dan Montserrat (lesen dalam `fonts/`).
- Muzik `audio/music.mp3` dijana dengan ElevenLabs Music, instrumental, 30 s. Semak terma pelan anda sebelum guna untuk iklan berbayar.
- Pembetulan warna sangat ringan sahaja, supaya bakso kekal seperti produk sebenar.
