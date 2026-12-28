---
title: Properti dan kamar
description: Bangunan, kamar yang benar-benar dipesan tamu, dan fakta yang membuat pesan tamu serta situs booking Anda spesifik, bukan kabur.
sidebar:
  order: 1
---

**Properti** adalah bangunan atau alamat. **Kamar** adalah unit yang bisa dipesan di dalamnya. Kamar
adalah yang dipesan tamu, yang dipetakan channel, dan yang ditagihkan. Lihat
[Bagaimana Santara AI disusun](/id/start/concepts/#properti-lalu-kamar) bila pembagian ini baru bagi
Anda.

![Properti: setiap kamar dikelompokkan di bawah propertinya, dengan harga per malam, unit, saluran, dan status, serta filter Semua / Perlu tindakan / Aktif / Belum tayang.](/screens/properties.id.png)

## Membuatnya manual

Anda tidak memerlukan channel. **Properti → Tambah properti**, isi dasarnya, lalu tambahkan kamar
pertamanya — kamar itulah yang dipesan tamu, jadi properti tanpa kamar tidak bisa menjual.

Ini jalur yang tepat bila Anda hanya menerima booking langsung, atau ingin menyiapkan semuanya
sebelum menghubungkan channel.

## Properti hasil impor

Properti yang dibuat dari [listing hasil impor](/id/channels/airbnb/) datang terisi dari channel:
judul, deskripsi, foto, fasilitas, kapasitas, dan tarif. Channel tidak menyimpan semuanya, jadi
periksa dua hal ini setelah impor:

1. **Harga per malam** — kamar tanpa harga tidak bisa terjual.
2. **Kapasitas tamu** — ini menentukan harga tamu tambahan dan apa yang diterima Booking.com.

## Yang tinggal di properti

Alamat, deskripsi, aturan rumah, foto bangunan, **klaster kebersihan**, dan listing yang terhubung.

## Pengaturan properti

**Pengaturan** pada sebuah properti membuka **Pengaturan properti**: aturan yang diterapkan channel
Anda ke seluruh properti. Tekan **Simpan pengaturan**; halaman lalu menunjukkan apakah perubahan
sampai ke channel — *Tersinkron ke saluran*, atau sinkronisasi tertunda atau gagal.

| Kartu | Yang diaturnya |
| --- | --- |
| **Informasi dasar**, **Kontak**, **Lokasi** | Judul, mata uang default, jenis properti, kontak, alamat, dan koordinat yang dibagikan ke channel. Mengganti mata uang tidak mengubah rate plan kamar yang sudah ada |
| **Pengaturan harga** | Harga minimum dan maksimum properti |
| **Pengaturan pembaruan ketersediaan otomatis** | Apakah ketersediaan berubah sendiri saat booking diubah atau dibatalkan. Booking baru selalu mengurangi ketersediaan — itu tidak bisa dimatikan |
| **Hari inventaris** | Berapa hari ke depan kalender berjalan, dari 100 sampai 730 |
| **Pengaturan menginap minimum** | Pakai satu jenis menginap minimum saja: **Kedatangan (arrival)**, **Sepanjang menginap (through)**, atau **Keduanya** |
| **Batas waktu penjualan** | Kapan penjualan untuk hari yang sama berhenti, menurut zona waktu properti. Pada jam itu, ketersediaan hari tersebut menjadi 0 |
| **Maksimum hari ke depan** | Menutup tanggal yang lebih jauh dari jumlah **Hari yang dibuka** |

:::caution[Dua di antaranya tidak bisa dibalik begitu saja]
- Mengganti **jenis menginap minimum** menghapus semua nilai dari jenis yang tidak lagi dipakai.
  Jalankan sinkronisasi penuh sesudahnya dan periksa hasilnya.
- **Maksimum hari ke depan** tidak membuka kembali tanggal dengan sendirinya saat Anda mengubahnya
  nanti.
:::

## Yang tinggal di kamar

- **Harga dan rate plan** — lihat [Smart pricing](/id/money/pricing/).
- **Kapasitas** — jumlah tamu, dan harga tamu tambahan.
- **Jumlah unit** — berapa unit identik yang diwakili kamar ini. Satu apartemen adalah 1. Ini batas
  keras ketersediaan, di mana pun.
- **Foto** kamar itu sendiri.
- **Fasilitas** dan deskripsi kamar.
- **Pemetaan channel**.

### Seluruh tempat

Properti dengan beberapa kamar juga bisa menjual **seluruh tempat**: satu kamar ditandai **Seluruh
tempat** di pengaturannya, dan tamu yang memesannya mendapat seluruh properti. Pemesanan di kamar itu
menutup semua kamar lain pada malam-malam tersebut, dan pemesanan di kamar lain mana pun menutupnya —
jadi tempat itu tidak pernah terjual dua kali. Kalender menandai malam-malam itu *Dipesan di* … *—
seluruh tempat tidak bisa disewakan malam-malam ini*.

Satu properti hanya punya satu seluruh tempat. Airbnb ikut menentukannya: listing yang disebut Airbnb
sebagai rumah utuh harus menjadi seluruh tempat, dan yang disebut kamar pribadi atau bersama tidak
bisa. Saat Anda mengimpor listing rumah utuh ke bangunan yang sudah ada, Santara AI menjadikannya
seluruh tempat dan memberitahukannya.

Booking.com belum bisa dipetakan ke seluruh tempat. Saat penyiapan Booking.com menemukannya, Anda
diminta melewatinya: memetakannya ke satu kamar, atau membuat kamar untuknya, akan membuat seluruh
tempat dan kamar-kamarnya terjual pada malam yang sama. Untuk bantuan menjualnya di sana, hubungi
dukungan.

## Informasi menginap: wifi, kode pintu, akses

Semuanya ada di **dua** level. Atur di properti dan semua kamar mewarisi; atur di kamar dan kamar itu
yang menang. Kosongkan nilai kamar untuk mewarisi.

| Kolom | Dipakai di |
| --- | --- |
| Nama dan kata sandi wifi | Pesan kedatangan, situs booking, balasan tamu, [buku panduan tamu](/id/setup/guidebook/) (kata sandi hanya untuk tamu terverifikasi) |
| Kode pintu / lockbox | Pesan kedatangan; buku panduan tamu, hanya untuk tamu yang sudah mengonfirmasi pemesanan |
| Catatan akses | Pesan kedatangan; buku panduan tamu, hanya untuk tamu terverifikasi |
| Jam check-in dan check-out | Di mana-mana, termasuk penjadwalan kebersihan |

:::caution[Kode pintu dikendalikan aksesnya]
Kode pintu dan catatan akses hanya terlihat oleh peran yang membutuhkannya. Petugas kebersihan
melihat bangunan tempat mereka bekerja; mereka tidak melihat kode bangunan lain. Lihat
[Tim dan peran](/id/setup/team/).
:::

## Kenapa mengisinya penting

Bagian AI produk ini hanya sespesifik properti di baliknya. Properti tanpa jam check-in, tanpa wifi,
dan tanpa alamat menghasilkan draf tamu yang kabur dan waktu upsell yang lemah. Justru karena itu
halaman setiap kamar punya daftar periksa **Siap dijual**, dan **Kode pintu & Wi-Fi** termasuk di
dalamnya.

Di layar properti, filter **Perlu tindakan** menampilkan kamar yang belum bisa menjual dengan benar —
belum ada harga per malam, tamu maksimum belum dikonfirmasi, atau sinkronisasi saluran gagal.

## Menyinkronkan dari channel

**Impor data saluran** pada sebuah properti menarik reservasi, kalender, pesan, dan detail listing
terbaru — konfirmasikan dengan **Impor sekarang**. Di mana channel punya nilainya, **nilai itu
menggantikan milik properti**; kolom yang tidak disediakan channel tetap seperti adanya. Gunakan
setelah menyunting listing di channel; jangan gunakan tepat setelah menyunting sesuatu di sini yang
juga diketahui channel.

## Memindahkan, menggandakan, menghapus

- **Memindahkan kamar ke properti lain** — hanya mungkin selama kamar itu belum dipetakan ke channel.
- **Menggandakan kamar** — menyalin dasar, okupansi, detail, dan rate plan manualnya sebagai
  *"(salinan)"*. Salinan tidak tertaut ke channel mana pun sampai Anda memetakannya.
- **Menghapus kamar** — rate plan, kalender ketersediaan, dan fotonya hilang. Reservasi dan ulasan
  lama disimpan tetapi tidak lagi melekat pada kamar.
- **Menghapus properti** — hanya pemilik workspace yang bisa, dan ditolak selama listing channel
  masih terhubung. Putuskan dulu, supaya sisi channel ikut dibersihkan. Penghapusan ini membuang
  **reservasi, kalender, dan pesannya** beserta listing yang terhubung di Santara AI, bukan hanya
  propertinya. Tagihan yang sudah dibayar untuk bulan ini tidak dikembalikan.
