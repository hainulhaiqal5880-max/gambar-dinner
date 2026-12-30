# Cendana Cafe: kartun 3D 30 s

`cendana-cafe-kartun-30s.mp4` (1080×1920, 30 fps) dan `cover.jpg`. Cerita: Abang Man tunggu kereta servis, jumpa Cendana Cafe, tak nak balik.

- `cendana-cafe-nasi-lemak-free-30s.mp4`: penutup tawaran nasi lemak free untuk pelanggan servis (`bash build.sh free`).
- `cendana-cafe-suasana-servis-30s.mp4`: tawaran nasi lemak free dengan rakaman sebenar ruang menunggu, kafe dan bengkel (`bash build.sh suasana`). Muka dan nombor plat dalam klip sudah dikaburkan.
- `cendana-cafe-kak-ros-35s.mp4`: seperti di atas, dengan babak Kak Ros makan dan puji nasi lemak (`bash build.sh ros`). Suara Kak Ros: ElevenLabs "Aisyah - Village Aunty Character".
- Bina semula: `bash build.sh`. Semak babak sahaja: `node render.js <folder> 3.4,8.7,28`.
- `adegan.html` set, kamera, lakonan, papan akhir; `lukis.js` watak; `masa.py` jeda, sari kata, bunyi.
- `assets/logo.png` dikeluarkan daripada foto papan menu. Gantikan dengan fail logo asal bila ada.
- `assets/klip/` potongan video sebenar kafe. Nama menu diambil daripada papan menu di premis.
- Suara dan muzik: ElevenLabs (Azlan, eleven_v4; eleven_music_v2_5, disunting ke 30 s).
- Kulit video: `node cover.js cover-kak-ros.jpg` (susun atur dalam `cover.html`).
