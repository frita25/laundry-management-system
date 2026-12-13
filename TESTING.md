# Dokumentasi Pengujian Sistem

## 1. Tujuan Pengujian
Pengujian dilakukan untuk memastikan fitur pengelolaan pelanggan, transaksi laundry, validasi input, dan perhitungan harga berjalan sesuai kebutuhan.

## 2. Hasil Pengujian

| No. | Skenario Pengujian | Hasil yang Diharapkan | Hasil Aktual | Status |
|---|---|---|---|---|
| 1 | Menambahkan pelanggan dengan data lengkap | Data pelanggan tersimpan | Data pelanggan berhasil ditambahkan | Berhasil |
| 2 | Menambahkan transaksi dengan data valid | Transaksi tersimpan dan total harga dihitung | Transaksi berhasil disimpan | Berhasil |
| 3 | Menyimpan transaksi tanpa memilih pelanggan | Sistem menolak input | Sistem menampilkan validasi pemilihan pelanggan | Berhasil |
| 4 | Memasukkan berat cucian negatif | Sistem menolak nilai berat negatif | Sistem menampilkan validasi nilai minimal 0,1 | Berhasil |
| 5 | Menguji perhitungan harga dengan simulasi bug | Total harga sesuai tarif dikali berat | Ditemukan kesalahan perhitungan saat simulasi | Gagal (sebelum perbaikan) |
| 6 | Menguji ulang setelah perbaikan rumus | Total harga kembali sesuai perhitungan | Perhitungan kembali benar | Berhasil |

## 3. Perbaikan Bug
Pada pengujian perhitungan harga, dilakukan simulasi kesalahan dengan mengganti operator perkalian menjadi penjumlahan. Akibatnya, sistem menghasilkan total harga yang tidak sesuai.

Perbaikan dilakukan dengan mengembalikan operator penjumlahan menjadi perkalian sehingga perhitungan total harga kembali sesuai dengan tarif layanan dan berat cucian.

## 4. Kesimpulan
Berdasarkan pengujian yang dilakukan, fitur utama aplikasi dapat berjalan sesuai skenario. Validasi input berhasil mencegah data yang tidak sesuai, sedangkan kesalahan perhitungan harga berhasil diperbaiki melalui pengujian ulang.