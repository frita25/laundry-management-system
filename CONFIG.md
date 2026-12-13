
# Configuration Management

## Deskripsi
Configuration Management digunakan untuk mengelola
konfigurasi aplikasi Laundry Management System pada
lingkungan Development, Testing, dan Production.

## 1. Development
File: config/config.dev.js

Digunakan selama proses pengembangan aplikasi.
Debug diaktifkan untuk membantu proses pemeriksaan.

## 2. Testing
File: config/config.test.js

Digunakan untuk lingkungan pengujian aplikasi
sebelum diterapkan pada lingkungan Production.

## 3. Production
File: config/config.prod.js

Digunakan untuk lingkungan aplikasi yang siap
digunakan. Debug dinonaktifkan.

## Pengelolaan Konfigurasi
Pemilihan konfigurasi dilakukan melalui file
JavaScript yang dipanggil pada index.html.

## Keamanan
Tidak menyimpan password, API key, atau informasi
rahasia di dalam file konfigurasi.