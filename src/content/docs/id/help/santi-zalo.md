---
title: Santi di Zalo
description: Mengobrol dengan Santi di Zalo — pribadi atau di grup tim. Tautkan sekali dengan akun Santara AI; pilihan muncul sebagai angka yang Anda balas.
sidebar:
  order: 2
---

Santi di Zalo bekerja seperti [di Telegram](/id/help/santi-telegram/): bertanya, menyetujui
perubahan, memulai dan menyelesaikan tugas kebersihan, dan mengirim foto — setiap orang dengan **akun
Santara AI miliknya sendiri**, jadi Santi hanya melihat dan melakukan apa yang diizinkan perannya.

Satu-satunya perbedaan: **bot Zalo tidak punya tombol.** Di mana Telegram menampilkan tombol, Santi di
Zalo mengirim **pilihan bernomor**, dan Anda membalas dengan angkanya:

> 📝 Blokir Villa A · 1 malam (12 Nov)
>
> Lanjutkan? Balas dengan angka, atau OK.
>
> **[1] ✅ Konfirmasi   [2] Batal**

Balas **1**. Selesai — angka itu berlaku persis seperti mengetuk tombol, dan pemeriksaannya sama
(hanya orang yang meminta yang bisa mengonfirmasi perubahannya sendiri).

## Terhubung

:::note[Mulai dari chat pribadi]
Zalo tidak mengizinkan bot mengirim pesan lebih dulu kepada Anda. Jadi **pertama kali**, buka **chat
pribadi dengan Bot SantiAI** dan kirim pesan di sana — meskipun tim Anda memakai Santi di grup.
Setelah tertaut, Santi juga menjawab Anda di grup.
:::

![Menghubungkan Santi di Zalo: sapa, buka tautan masuk dan tekan Link Zalo, lalu tanya apa saja.](/diagrams/santi-zalo-connect.id.svg)

1. Buka **Bot SantiAI** di Zalo — host Anda atau tim Santara AI membagikan tautan atau kode QR-nya —
   lalu kirim apa saja, misalnya *"Ada apa hari ini?"*.
2. Santi membalas dengan **tautan masuk**. Buka, masuk ke Santara AI, dan periksa halaman menyebutkan
   akun Zalo **Anda** dan akun Santara AI **Anda**. Tekan **Link Zalo**.
3. Kembali ke Zalo, Santi memberi tahu bahwa akun sudah tertaut dan menjawab pertanyaan pertama Anda.

Tautan hanya bisa dipakai sekali dan berlaku 10 menit. Untuk memutuskan nanti, kirim **/unlink**.

:::caution[Hanya tautkan Zalo Anda sendiri]
Kalau seseorang mengirimi Anda tautan untuk masuk, tutup saja. Halaman itu menyebutkan akun Zalo mana
yang akan ditautkan — kalau itu bukan Anda, jangan tekan tombolnya.
:::

## Bertanya, menyetujui, membersihkan

Semua yang ada di [Santi di Telegram](/id/help/santi-telegram/) berlaku di sini, dengan angka sebagai
pengganti tombol:

- **Pertanyaan** — tulis seperti biasa; Santi menjawab dalam bahasa Anda.
- **Perubahan** — Santi menampilkan semua detailnya dulu, dalam bahasa Anda; balas **1** sekali untuk konfirmasi, **2**
  untuk membatalkan. Di chat pribadi, **OK** dan **Tidak** juga bisa; di grup, hanya angkanya. Perubahan
  besar, seperti membatalkan pemesanan, perlu balasan persis **YA LAKUKAN** di chat pribadi.
- **Langkah berikutnya** — setelah menjawab, Santi menawarkan langkah berikutnya bernomor; balas dengan nomornya dan Santi menjawabnya di sini.
- **/jobs** — tugas kebersihan hari ini sebagai daftar bernomor: *[1] ▶ Mulai · Villa A*, *[2] ✅
  Selesai · Villa A*… Balas dengan angkanya untuk memulai atau menyelesaikan tugas.
- **Foto** — kirim ke Santi (di grup, tulis **@Santi** di keterangan). Santi menampilkan tugas hari
  ini dengan nomor; balas dengan nomor tugasnya dan foto dilampirkan di Santara AI.

Nomor berlaku 15 menit dan selalu mengacu ke daftar **terbaru** Santi di chat itu. Kalau Anda
membalas daftar lama, kirim **/jobs** lagi untuk daftar baru.

## Grup tim Anda

![Menambahkan Santi ke grup Zalo: buka tautan undangan dan pilih grup, host mengirim /use, lalu sebut @Santi dan balas dengan angka.](/diagrams/santi-zalo-group.id.svg)

**Tambahkan Santi ke grup** (sekali, oleh siapa pun di grup — biasanya host):

1. Di ponsel, buka tautan undangan: **[https://bot.zaloplatforms.com/groups/invite/bot.VmIvWNvh](https://bot.zaloplatforms.com/groups/invite/bot.VmIvWNvh)**.
2. Zalo membuka **Undang Bot SantiAI ke grup**. Pilih grup tim Anda dan konfirmasi.
3. Di grup, **host, admin, atau co-host** mengirim **/use**. Santi membalas bahwa grup sekarang
   terhubung ke workspace Anda.

**Setelah itu semua orang bisa memakainya:**

4. Tulis **@Santi** di awal pesan, atau kirim **/perintah** seperti **/jobs**.
5. Saat Santi mengirim pilihan bernomor, balas dengan angkanya saja — **2** berarti "Selesai".
6. Setiap orang menautkan Zalo-nya sendiri sekali, **di chat pribadi dengan Bot SantiAI** (lihat
   *Terhubung* di atas). Sebelum itu, Santi hanya mengingatkan mereka di grup untuk mengirim pesan
   pribadi ke bot.
7. Menyebut dengan ketukan juga bisa: Zalo menulis **@Bot SantiAI** dan Santi mengenalinya, sama
   seperti mengetik **@Santi**.

Seperti di Telegram, grup tim biasa hanya mendapat urusan tim — kebersihan, tiket, dan tanggal.
Tanyakan pendapatan, pembayaran, atau pesan tamu di chat pribadi dengan Santi. Fitur grup untuk bot
di Zalo masih Beta, jadi kalau Santi melewatkan pesan di grup, mulai dengan **@Santi** atau pakai
**/perintah**.

## Notifikasi

Orang yang sudah tertaut menerima pemberitahuan Santi — ringkasan pagi, pemesanan baru dan pembatalan,
tamu yang menunggu lebih dari dua jam — di chat Zalo **pribadi** dengan Santi, tidak pernah di grup.

Ringkasan pagi menampilkan siapa yang tiba dan berangkat hari ini, di mana, dan jam berapa (jika sudah
diketahui) — juga tamu yang menunggu balasan dan tugas kebersihan hari ini. Daftar panjang menampilkan
lima tamu pertama dan jumlah sisanya.

Setiap pemberitahuan disertai pilihan bernomor — **📋 Hari ini**, **Detail**, **✍️ Buat balasan**, dan lainnya. Balas dengan angkanya dan Santi menjawab langsung di chat. Petugas kebersihan juga mendapat pengingat sekitar 30 menit sebelum mulai, dengan pilihan **[1] ▶ Mulai**.

## Perintah

| Perintah | Fungsinya |
|---|---|
| **/jobs** | Tugas kebersihan hari ini, bernomor: balas untuk memulai atau menyelesaikan |
| **/today** | Ada apa hari ini |
| **/guests** | Tamu yang menunggu balasan |
| **/use** | Hubungkan grup ini ke workspace Anda (host, admin, co-host) |
| **/help** | Apa yang bisa Santi lakukan di sini |
| **/workspace** | Lihat workspace Anda, atau ganti dengan angka atau **/workspace** *nama* (chat pribadi) |
| **/unlink** | Putuskan akun Zalo Anda |
