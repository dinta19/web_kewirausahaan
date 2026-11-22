# Landing Page Merchandise: Lanyard + Carabiner Telkom University Jakarta

Website statis satu halaman (*Single-Page Landing Page*) untuk mempromosikan dan menerima **Pre-Order (PO) Batch 1** produk **Lanyard Sublimasi + Carabiner** khas **Telkom University Jakarta** oleh **Kelompok 5 (Minangkabau United)**.

Dibangun menggunakan arsitektur **`design-taste-frontend` (`tasteskill 2.5.0`)**: sistem desain satu kesatuan (`assets/system.css`, `assets/layout/layout.css`, `assets/motion/motion.css`), ritme satu section per layar, *equal left & right edges* (`.wrap` 12 kolom), tipografi **Funnel Display + Funnel Sans**, palet **Merah Telkom (`#b01c22`) + Krem Hangat (`#f7f3ec`) + Ink (`#221f1c`)**, serta *quiet micro-interactions*.

---

## 📁 Struktur Folder Proyek

```text
/
├── index.html                        # Halaman utama (berbasis starter.html taste-skill 2.5)
├── css/
│   └── style.css                     # Ekstensi komponen proyek di atas system.css & layout.css
├── js/
│   └── main.js                       # Objek CONFIG terpusat + filter tab desain & image fallback
├── assets/
│   ├── favicon.svg                   # Ikon tab browser bertema Merah Telkom University
│   ├── system.css                    # Sistem token, grid 12 kolom, nav, kartu, FAQ & footer (taste-skill)
│   ├── system.js                     # Handler navigasi mobile sheet, tab & guard (taste-skill)
│   ├── layout/                       # Layout ritme layar & hero split (layout.css, layout.js)
│   ├── motion/                       # Micro-interactions hover, press & zoom (motion.css, motion.js)
│   ├── ui/                           # Komponen kartu & panel (cards.css, base.css, ui.js)
│   ├── backgrounds/                  # Token ground (backgrounds.css, backgrounds.js)
│   ├── icons/                        # Stylesheet ikon (icon.css)
│   └── images/
│       ├── hero-mockup.png           # Mockup produk 2-in-1 (dari foto yang dilampirkan)
│       ├── bundle.png                # Gambar kartu Paket Bundling (dari foto yang dilampirkan)
│       ├── topographic-front.png     # Potongan tampak depan desain #02 Topographic
│       ├── topographic-back.png      # Potongan tampak belakang desain #02 Topographic
│       ├── topographic-card.png      # Preview utuh Front & Back desain #02 Topographic
│       ├── heritage-front.png        # Potongan tampak depan desain #04 Heritage
│       ├── heritage-back.png         # Potongan tampak belakang desain #04 Heritage
│       ├── heritage-card.png         # Preview utuh Front & Back desain #04 Heritage
│       ├── lanyard-catalog.png       # Lembar katalog desain lengkap
│       └── carabiner-placeholder.svg # Ilustrasi vektor studio Carabiner (foto asli menyusul)
├── vercel.json                       # Konfigurasi static site untuk Vercel
└── README.md                         # Dokumentasi & panduan kustomisasi
```

---

## 🚀 1. Cara Menjalankan Secara Lokal

1. **Membuka Langsung**: Klik dua kali file **`index.html`** untuk membukanya di browser (Chrome / Edge / Firefox).
2. **Menjalankan dengan Local Server (Disarankan untuk Menguji ES Modules `system.js` & `motion.js` atau Membuka dari HP)**:
   Buka terminal/PowerShell di folder proyek ini, lalu jalankan:
   ```powershell
   python -m http.server 8080 --bind 0.0.0.0
   ```
   Lalu buka `http://localhost:8080` di laptop, atau `http://<IP-Wi-Fi-Laptop>:8080` dari browser HP Anda.

---

## ✏️ 2. Daftar Placeholder yang Harus Diganti

Seluruh data yang perlu disesuaikan oleh tim sudah dikumpulkan di **satu objek `CONFIG`** pada bagian paling atas file **[js/main.js](file:///c:/Users/HP/Downloads/Landing%20Page%20KWU/js/main.js)**:

| Properti di `CONFIG` (`js/main.js`) | Nilai Saat Ini | Keterangan & Contoh Pengisian |
| :--- | :--- | :--- |
| `whatsappNumber` | `"6281234567890"` | Nomor WA Admin format `62` tanpa `+` atau spasi (contoh: `"6281398765432"`) |
| `whatsappDisplay` | `"0812-XXXX-XXXX (Admin Telkom University Merch)"` | Teks nomor WA yang tampil di Footer |
| `googleFormUrl` | `"https://forms.gle/ISI_LINK_GOOGLE_FORM_PO"` | Tautan Google Form / Linktree Pre-Order Batch 1 |
| `prices.bundling` | `"Rp 30.000"` | Harga Paket Bundling Lanyard + Carabiner (contoh: `"Rp 35.000"`) |
| `prices.bundlingStrike` | `"Rp 35.000"` | Harga normal jika beli terpisah (contoh: `"Rp 45.000"`) |
| `prices.lanyardOnly` | `"Rp 20.000"` | Harga satuan Lanyard Saja (contoh: `"Rp 25.000"`) |
| `prices.carabinerOnly` | `"Rp 15.000"` | Harga satuan Carabiner Saja (contoh: `"Rp 15.000"`) |
| `poCloseDate` | `"4 Desember 2026"` | Tanggal penutupan PO Batch 1 (Open PO 2 minggu) |
| `productionEstimate` | `"7–10 Hari Kerja"` | Estimasi lama produksi vendor |
| `codLocation` | `"Area Kampus Tel-U Jakarta & Market Day"` | Lokasi pengambilan COD gratis di kampus |
| `dpPolicy` | `"Bayar Lunas Langsung via QRIS / E-Wallet / Bank Jago"` | Ketentuan pembayaran lunas pada bagian FAQ |
| `warrantyClaimWindow` | `"2x24 Jam Sejak COD"` | Batas waktu klaim garansi tukar produk baru |
| `social.instagramUrl` | `"https://www.instagram.com/clipsi.studio/"` | Link profil Instagram resmi tim |
| `social.instagramHandle` | `"@clipsi.studio"` | Username Instagram tim |

---

## 🖼️ 3. Daftar Gambar Produk & Ukuran yang Disarankan

| Nama File di `assets/images/` | Status Saat Ini | Fungsi di Halaman | Ukuran / Rasio yang Disarankan |
| :--- | :--- | :--- | :--- |
| `hero-mockup.png` | ✅ Sudah terpasang | Gambar utama di Hero Section (Lanyard + Carabiner + ID Card + Flashdisk) | `800 × 800 px` (Rasio 1:1) |
| `bundle.png` | ✅ Sudah terpasang | Gambar kartu **Paket Bundling (Paling Hemat / Best Value)** & Mega Menu | `800 × 800 px` (Rasio 1:1) |
| `topographic-front.png` | ✅ Sudah terpasang | Pita tampak depan (Front) Desain **#02 Topographic** | `1200 × 60 px` |
| `topographic-back.png` | ✅ Sudah terpasang | Pita tampak belakang (Back) Desain **#02 Topographic** | `1200 × 60 px` |
| `topographic-card.png` | ✅ Sudah terpasang | Preview kartu menu Desain **#02 Topographic** | `1000 × 120 px` |
| `heritage-front.png` | ✅ Sudah terpasang | Pita tampak depan (Front) Desain **#04 Heritage** | `1200 × 60 px` |
| `heritage-back.png` | ✅ Sudah terpasang | Pita tampak belakang (Back) Desain **#04 Heritage** | `1200 × 60 px` |
| `heritage-card.png` | ✅ Sudah terpasang | Preview kartu menu & paket Lanyard Saja **#04 Heritage** | `1000 × 128 px` |
| `lanyard-catalog.png` | ✅ Sudah terpasang | Gambar katalog desain lengkap pada bagian penutup (`close--photo`) | `1200 × 800 px` |
| `carabiner.png` | ⏳ **Menyusul** (Memakai `carabiner-placeholder.svg`) | Gambar produk pada kartu **Carabiner Saja** | `600 × 450 px` (Rasio 4:3) |

### Cara Memasang Foto Carabiner Saat Sudah Tersedia:
1. Simpan foto carabiner Anda ke `assets/images/carabiner.png`.
2. Buka `js/main.js` dan ubah `useRealCarabinerPhoto: true` di dalam objek `CONFIG`.

---

## 🎨 4. Cara Mengubah Warna & Font (`design-taste-frontend`)

Token warna dan tipografi hasil *deal* (`start.mjs brand`) berada pada blok `<style>:root { ... }</style>` di dalam `<head>` file **[index.html](file:///c:/Users/HP/Downloads/Landing%20Page%20KWU/index.html)**:

```css
:root {
  --p-bg: #f7f3ec;         /* Latar utama krem hangat */
  --p-surface: #ede6da;    /* Latar sekunder (ground-surface) */
  --p-ink: #221f1c;        /* Warna teks utama */
  --p-muted: #625a52;      /* Warna teks sekunder */
  --p-accent: #b01c22;     /* Merah utama Telkom University */
  --p-action: #b01c22;     /* Warna tombol CTA utama */
  --font-display: "Funnel Display", system-ui, sans-serif;
  --font-text: "Funnel Sans", system-ui, sans-serif;
}
```

---

## 📊 5. Panduan Menghubungkan Form Web ke Google Sheets (100% Gratis)

Website ini sudah dilengkapi **Modal Checkout Pre-Order Langsung di Web** tanpa perlu login customer. Berikut langkah 2 menit untuk menghubungkannya ke Google Sheets tim Anda:

1. Buat **Google Spreadsheet** baru di Google Drive tim Anda (misal diberi nama: `Rekap Pre-Order Clipsi`).
2. Di menu atas Spreadsheet, klik **Extensions (Ekstensi)** → **Apps Script**.
3. Hapus kode yang ada di dalamnya, lalu *copy-paste* kode di bawah ini:

```javascript
function saveProofToDrive(data) {
  if (!data || !data.proofImageBase64) return "";
  try {
    var folderName = "Bukti Pembayaran Clipsi";
    var folders = DriveApp.getFoldersByName(folderName);
    var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(folderName);

    var mimeType = data.proofMimeType || "image/jpeg";
    var ext = mimeType.indexOf("png") !== -1 ? "png" : "jpg";
    var cleanOrderId = String(data.orderId || "ORDER").replace(/[^a-zA-Z0-9_-]/g, "");
    var cleanName = String(data.customerName || "Customer").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 28);
    var fileName = cleanOrderId + "_" + cleanName + "." + ext;

    var bytes = Utilities.base64Decode(data.proofImageBase64);
    var blob = Utilities.newBlob(bytes, mimeType, fileName);
    var file = folder.createFile(blob);

    // Buka izin lihat lewat link agar seluruh tim Clipsi bisa langsung membuka bukti dari SPS
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return file.getUrl();
  } catch (err) {
    return "Gagal simpan foto: " + err.toString();
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];

    // Buat baris judul kolom otomatis jika sheet masih kosong
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Waktu Order",
        "Kode Pesanan",
        "Nama Lengkap",
        "No. WhatsApp",
        "Paket Produk",
        "Desain Lanyard",
        "Desain Carabiner",
        "Jumlah",
        "Total Harga",
        "Nominal Transfer",
        "Skema Bayar",
        "Metode Ambil",
        "Catatan",
        "Status Pesanan",
        "Bukti Pembayaran"
      ]);
      sheet.getRange(1, 1, 1, 15).setFontWeight("bold").setBackground("#f7f3ec");
      sheet.setFrozenRows(1);
    } else if (!sheet.getRange(1, 15).getValue()) {
      // Tambahkan header Kolom O otomatis bila SPS sebelumnya baru memiliki 14 kolom
      sheet.getRange(1, 15).setValue("Bukti Pembayaran").setFontWeight("bold").setBackground("#f7f3ec");
    }

    var data = JSON.parse(e.postData.contents);
    var proofUrl = saveProofToDrive(data);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("id-ID"),
      data.orderId || "-",
      data.customerName || "-",
      "'" + (data.customerPhone || "-"), // Tanda kutip menjaga angka 0 di depan nomor HP
      data.packageType || "-",
      data.lanyardDesign || "-",
      data.carabinerDesign || "-",
      Number(data.quantity) || 1,
      data.totalPrice || "-",
      data.amountToPayNow || "-",
      data.paymentScheme || "-",
      data.pickupMethod || "-",
      data.notes || "-",
      data.orderStatus || "Sudah Upload Bukti Pembayaran",
      proofUrl ? "Lihat Bukti Bayar" : "-"
    ]);

    // Ubah sel Kolom O pada baris baru menjadi link klik langsung "Lihat Bukti Bayar" (aman di semua bahasa SPS)
    if (proofUrl && proofUrl.indexOf("http") === 0) {
      var lastRow = sheet.getLastRow();
      var richLink = SpreadsheetApp.newRichTextValue()
        .setText("Lihat Bukti Bayar")
        .setLinkUrl(proofUrl)
        .build();
      sheet.getRange(lastRow, 15).setRichTextValue(richLink);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, status: "success", orderId: data.orderId, proofUrl: proofUrl }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function normalizePhone(phone) {
  var digits = String(phone || "").replace(/[^0-9]/g, "");
  if (digits.indexOf("62") === 0) digits = "0" + digits.slice(2);
  if (digits.indexOf("8") === 0) digits = "0" + digits;
  return digits;
}

function doGet(e) {
  var phoneQuery = normalizePhone(e && e.parameter ? e.parameter.phone : "");
  if (!phoneQuery || phoneQuery.length < 9) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: "Nomor WhatsApp tidak valid." }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheets()[0];
  var rows = sheet.getDataRange().getValues();
  var results = [];

  for (var i = 1; i < rows.length; i++) {
    var row = rows[i];
    if (normalizePhone(row[3]) === phoneQuery) {
      results.push({
        timestamp: row[0],
        orderId: row[1],
        customerName: row[2],
        packageType: row[4],
        lanyardDesign: row[5],
        carabinerDesign: row[6],
        quantity: row[7],
        totalPrice: row[8],
        amountToPayNow: row[9],
        paymentScheme: row[10],
        pickupMethod: row[11],
        orderStatus: row[13] || "Sudah Upload Bukti Pembayaran"
      });
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: "success", orders: results.reverse() }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Klik tombol **Deploy (Terapkan)** di kanan atas → pilih **New deployment (Deployment baru)**:
   - Pilih jenis: **Web app (Aplikasi web)**
   - *Execute as*: **Me (Saya)**
   - *Who has access*: **Anyone (Siapa saja)** ← *Penting agar customer bisa submit tanpa login!*
5. Klik **Deploy**, salin **Web App URL** yang muncul (`https://script.google.com/macros/s/.../exec`), lalu tempelkan ke properti `googleSheetWebhookUrl` di dalam file `js/main.js`.
6. **Mengaktifkan Notifikasi Email Gratis di Google Sheets**:
   - Di Google Sheets, klik menu **Tools (Alat)** → **Notification settings (Setelan notifikasi)** → **Edit notifications** → pilih *Any changes are made* & *Email - right away*.

### Cara Mengembalikan ke Sistem Lama (Jika Diinginkan)
Jika sewaktu-waktu Anda ingin kembali ke sistem lama (klik tombol langsung membuka WhatsApp / Google Form), cukup buka `js/main.js` lalu ubah:
```javascript
orderMode: "legacy" // Sebelumnya: "web"
```
Seluruh tombol akan otomatis kembali seperti semula!
