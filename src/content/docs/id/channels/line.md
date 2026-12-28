---
title: LINE Official Account
description: Hubungkan LINE Official Account Anda agar chat tamu masuk ke Pesan dan Anda membalas dari sana.
sidebar:
  order: 8
---

Tamu yang mengirim pesan ke **LINE Official Account** Anda bisa masuk ke [Pesan](/id/daily/messages/),
di samping percakapan Airbnb dan Booking.com, dan Anda membalas dari sana. Halaman ini untuk chat tamu.
Untuk mengobrol dengan Santi di LINE sendiri, lihat [Santi di LINE](/id/help/santi-line/).

LINE adalah kotak di **Pengaturan → Saluran → Tambah saluran**, di filter **Pesan**. **Hubungkan
LINE** membuka **Hubungkan LINE Official Account**: dua nilai dari LINE Developers Console, sekitar 5
menit.

## Menghubungkan

1. Di **LINE Official Account Manager**, buka **Settings → Messaging API** dan aktifkan. Di **Response
   settings**, matikan **Auto-response** serta **Greeting message**.
2. Di **LINE Developers Console**, buka channel Messaging API akun Anda. Salin **Channel secret** (Basic
   settings), lalu terbitkan **Channel access token (long-lived)** di bagian Messaging API.
3. Tempel keduanya lalu tekan **Hubungkan**. Santara AI mengisi URL webhook di LINE untuk Anda. Lalu
   nyalakan **Webhooks** di **Response settings** (LINE baru mengizinkannya setelah URL terisi), dan di
   LINE Developers → Messaging API nyalakan **Webhook redelivery** agar pesan yang gagal sekali dikirim
   ulang.

Keduanya disimpan terenkripsi. Setiap langkah punya tautan yang membuka layar itu di LINE.

Di **Opsi lanjutan**, **Masukkan tamu ke** memilih properti untuk tamu baru. LINE tidak membagikan
nomor telepon, jadi tamu baru tetap di sana sampai Anda menautkannya ke pemesanan.

Bila akun itu sudah mengirim pesannya ke tempat lain — chatbot atau sistem lain — formulir akan
memberitahukannya. **Pindahkan pesan ke Santara AI** memindahkannya ke sini, dan alamat itu tidak lagi
menerimanya. Bila LINE belum bisa menjangkau Santara AI, periksa Channel secret, lalu hubungkan lagi.

## Setelah terhubung

Kartu **LINE** muncul di antara koneksi Anda. Kartu itu menunjukkan setiap akun, **Tautan tambah
teman**, dan ke mana tamu baru dimasukkan. **Tambah akun** menghubungkan akun lain.

Balasan dikirim sebagai pesan push LINE dan dihitung dalam kuota pesan bulanan akun Anda di LINE.

**Putuskan** menghentikan pesan baru masuk ke Santara AI. Percakapan yang sudah ada tetap di Pesan.
