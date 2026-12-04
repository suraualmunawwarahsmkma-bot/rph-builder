RPH BUILDER – VANILLA JAVASCRIPT + CSS

Fail:
- index.html: antaramuka
- style.css: tema dan cetakan A4
- app.js: logik dropdown, tarikh/hari, masa, preview, cetak, JSON
- data.js: data dropdown kurikulum
- header-rph.png: header rasmi buku dan pen

Cara guna:
1. Ekstrak ZIP.
2. Buka index.html dalam pelayar (atau letak semua fail dalam hosting web statik).
3. Pilih sistem RPH Pendidikan Islam atau Bahasa Arab.
4. Tekan Pratonton cetakan, kemudian Cetak / Simpan PDF.

PENTING TENTANG DATA KURIKULUM:
Data.js mengandungi beberapa rekod contoh yang dapat dikenal pasti daripada RPT KP2027 Tingkatan 1. Struktur untuk RPT Pendidikan Islam T2-T5, MPAK T4-T5, Bahasa Arab T2-T4 dan DSKP BA T4-T5 disediakan, tetapi rekod SK/SP terperinci belum dimasukkan sepenuhnya. Ruangan tersebut sengaja tidak diisi dengan kandungan rekaan. Lengkapkan CURRICULUM_DATA berdasarkan fail asal sebelum penggunaan rasmi.

TULISAN:
- Bahasa Arab: arah kanan ke kiri (RTL), lang/ar.
- Pendidikan Islam KSSM: mod Jawi/RTL.
- Pendidikan Islam MPAK: Rumi/LTR.
Untuk hasil PDF yang tepat, pasang fon Unicode Arab/Jawi seperti Noto Naskh Arabic atau Amiri pada komputer/hosting dan pastikan fon itu tersedia ketika cetakan.

GOOGLE DRIVE:
Butang Drive belum aktif. Untuk simpan ke folder RPH BUILDER setiap guru, perlu konfigurasi Google Cloud OAuth 2.0, Google Drive API dan kod backend/redirect yang selamat. Jangan letakkan client secret dalam JavaScript browser. Aplikasi statik ini belum melaksanakan login Google atau simpanan cloud.

MINGGU:
Dropdown disediakan 1 hingga 44. Tarikh dipilih menggunakan kalendar; hari dikira secara automatik. Masa menggunakan input type=time.


ELEMEN KHUSUS RPH PENDIDIKAN ISLAM:
Mengikut contoh fail RPH-bidang al-Quran(surah al-baqarah).docx, borang dan cetakan PI mempunyai:
Tahun; Masa/Durasi; Bidang Pembelajaran; Subbidang; Pembelajaran; Standard Pembelajaran; Objektif;
Set Induksi; Langkah 1 hingga Langkah 4; Penilaian/Pentaksiran; Rumusan; Refleksi.
Bagi Bahasa Arab, borang aktiviti berasingan disediakan supaya elemen PI tidak dipaksa masuk ke templat Bahasa Arab.

Nota tulisan:
Aplikasi menetapkan arah teks RTL untuk PI/Jawi dan Bahasa Arab, tetapi JavaScript biasa tidak menukarkan Rumi kepada Jawi secara automatik. Teks yang ditaip sendiri perlu ditaip atau ditampal dalam Jawi jika mahu dicetak Jawi. Data dropdown kurikulum yang telah disediakan dalam Jawi/Arab akan dipaparkan mengikut teks asal.
