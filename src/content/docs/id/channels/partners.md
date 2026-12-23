---
title: Mitra Santara AI
description: Bagikan properti ke marketplace mitra, dan jawab permintaan yang mereka kirim dari Pesan.
sidebar:
  order: 9
---

Beberapa marketplace bekerja langsung dengan Santara AI, tanpa channel manager di antaranya. Kotak
mereka di **Pengaturan → Saluran → Tambah saluran** punya lencana **Mitra Santara AI**. Setelah Anda
memakai salah satunya, ia punya kartu sendiri di antara koneksi Anda, seperti channel lain.

Pengaturan mitra saat ini hanya tersedia dalam bahasa Inggris, jadi label di bawah ditulis seperti di
aplikasi. Kartu permintaan di Pesan sudah berbahasa Indonesia.

Mitra bekerja dengan salah satu atau kedua cara berikut.

## Pemesanan langsung

Menekan kotaknya membuka **Connect** *nama mitra*, dengan satu sakelar per properti. Setiap sakelar
langsung tersimpan; **Done** menutupnya.

- Mitra yang **bisa memesan**: aktifkan sebuah properti dan mitra bisa melihat serta memesannya dengan
  harga kalender Anda. Pemesanannya menutup tanggal itu di channel lain, seperti pemesanan channel
  mana pun. Properti menunjukkan **Bookable**.
- Mitra yang **hanya menampilkan**: aktifkan sebuah properti dan mitra melihat listing, harga dasar,
  dan malam yang kosong. Mitra tidak bisa memesan atau mengubah apa pun di kalender Anda. Properti
  menunjukkan **Shared**.

Mematikannya menghentikan pemesanan baru atau menyembunyikan properti lagi; pemesanan yang sudah
dimiliki mitra tetap ada. Kartu menghitung berapa properti yang bisa dipesan.

## Permintaan

Beberapa mitra mengirim permintaan (prospek) alih-alih memesan. RUDI, marketplace sewa jangka
panjang, adalah yang pertama. Permintaannya masuk ke [Pesan](/id/daily/messages/), dan mitra diberi
tahu kelanjutannya.

Untuk menghubungkan, buka kartu mitra dan isi nilai yang diberikan mitra — untuk RUDI: **RUDI supplier
id**, **API key**, dan **Webhook secret**. Kartu itu juga menampilkan alamat webhook untuk ditempel di
dasbor mitra. Lalu tautkan setiap listing mitra (kode referensinya) ke sebuah properti, dan ke satu
kamar atau **Whole property** (seluruh properti), agar permintaan masuk ke kalender yang benar.

Setiap permintaan adalah percakapan berjudul *Permintaan mitra · kode*, dengan tahap seperti **Menunggu
jawaban Anda**, **Klien diserahkan ke Anda**, **Kunjungan dijadwalkan**, atau **Dipesan**. Tombolnya
mengikuti tahap:

- Sebelum klien diserahkan ke Anda: **Tersedia**, **Syarat lain**, **Tidak tersedia**, atau **Ajukan
  pertanyaan**.
- Setelah klien ada di tangan Anda: **Atur kunjungan**, **Kunjungan selesai**, **Buat pemesanan**,
  **Syarat disepakati**, **Kesepakatan ditutup**, atau **Tawarkan vila lain**.
- **Tandai gagal**, dengan alasan seperti klien menolak, harga tidak disepakati, atau sudah memesan di
  tempat lain.

Saat Anda memesan, mitra hanya diberi tahu tanggal, harga, dan mata uang — tidak ada data tamu.

**Disconnect** (putuskan) menghentikan permintaan baru masuk. Permintaan yang sudah ada tetap di Pesan.
