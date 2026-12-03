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
| `poCloseDate` | `"2 Desember 2026"` | Tanggal penutupan PO Batch 1 |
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
// ============================================================================
// GOOGLE APPS SCRIPT — CLIPSI ORDER + STOK REAL-TIME + ADMIN PANEL TAB "Stok"
// Total stok awal default: 60 pcs (30 Lanyard + 30 Carabiner = 15 per varian)
// ============================================================================
var DEFAULT_STOCK = {
  lanyard_topographic: 15,
  lanyard_heritage: 15,
  carabiner_topographic: 15,
  carabiner_heritage: 15
};

var DEFAULT_CARABINER_BUNDLE_THRESHOLD = 3;

function normalizeSkuMode(raw) {
  var s = String(raw || "").trim().toUpperCase().replace(/[\s-]+/g, "_");
  if (!s || s === "AUTO" || s === "OTOMATIS" || s === "NORMAL") return "AUTO";
  if (s === "READY" || s === "AKTIF" || s === "BUKA" || s === "OPEN" || s === "TERSEDIA") return "READY";
  if (s === "BUNDLE_ONLY" || s === "KHUSUS_BUNDLING" || s === "BUNDLING_ONLY" || s === "BUNDLE") return "BUNDLE_ONLY";
  if (s === "CLOSED" || s === "TUTUP" || s === "NONAKTIF" || s === "HABIS" || s === "OFF" || s === "TIDAK_TERSEDIA") return "CLOSED";
  return "AUTO";
}

function parsePoOpenFlag(raw) {
  var s = String(raw || "").trim().toUpperCase();
  if (!s) return true;
  if (/^(CLOSED|CLOSE|TUTUP|OFF|FALSE|0|NO|NONAKTIF)$/i.test(s)) return false;
  return true;
}

// PO Batch 2 hanya dibuka bila Admin menulis OPEN secara eksplisit (kosong = tutup)
function parseBatch2OpenFlag(raw) {
  var s = String(raw || "").trim().toUpperCase();
  return /^(OPEN|BUKA|DIBUKA|ON|TRUE|1|YES|AKTIF)$/.test(s);
}

// ============================================================================
// PO BATCH 2 — Pendaftaran tanpa pembayaran (data masuk ke tab "PO Batch 2")
// ============================================================================
var BATCH2_SHEET_NAME = "PO Batch 2";
var BATCH2_DEFAULT_STATUS = "Terdaftar PO Batch 2";
var BATCH2_PICKUP_LOCATIONS = ["Kampus SB", "Kampus B", "Kampus C"];
var BATCH2_MAX_QTY = 5;
var BATCH2_HEADERS = [
  "Waktu Daftar",
  "Kode Pendaftaran",
  "Nama Lengkap",
  "No. WhatsApp",
  "Paket Produk",
  "Desain Lanyard",
  "Desain Carabiner",
  "Jumlah",
  "Estimasi Total",
  "Lokasi Pengambilan",
  "Catatan",
  "Status"
];

// Jalankan fungsi ini SEKALI (pilih "setupBatch2" lalu klik Run) untuk menambahkan PO Batch 2
// TANPA menghapus isi tab "Stok" yang sudah ada. Aman dijalankan berulang kali.
function setupBatch2() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var stockSheet = ss.getSheetByName("Stok");
  if (!stockSheet) {
    throw new Error('Tab "Stok" belum ada. Jalankan setupAdminSheet terlebih dahulu.');
  }

  var keys = stockSheet.getLastRow() >= 1
    ? stockSheet.getRange(1, 1, stockSheet.getLastRow(), 1).getValues().map(function (r) {
        return String(r[0] || "").trim().toLowerCase();
      })
    : [];

  if (keys.indexOf("batch2_status") === -1) {
    stockSheet.appendRow(["batch2_status", "CLOSED", "-", "OPEN = pendaftaran PO Batch 2 (tanpa bayar) dibuka | CLOSED = ditutup"]);
    keys.push("batch2_status");
  }
  if (keys.indexOf("batch2_close_date") === -1) {
    stockSheet.appendRow(["batch2_close_date", "", "-", "Teks batas pendaftaran PO Batch 2 di website (boleh kosong)"]);
    keys.push("batch2_close_date");
  }

  var statusRow = keys.indexOf("batch2_status") + 1;
  var rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["OPEN", "CLOSED"], true)
    .setAllowInvalid(false)
    .build();
  stockSheet.getRange(statusRow, 2).setDataValidation(rule);

  getBatch2Sheet(ss);
}

function getBatch2Sheet(ss) {
  var sheet = ss.getSheetByName(BATCH2_SHEET_NAME);
  if (!sheet) {
    // Selalu taruh di urutan paling akhir agar tab pesanan Batch 1 tetap menjadi tab pertama (dipakai hitung stok)
    sheet = ss.insertSheet(BATCH2_SHEET_NAME, ss.getNumSheets());
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(BATCH2_HEADERS);
    sheet.getRange(1, 1, 1, BATCH2_HEADERS.length).setFontWeight("bold").setBackground("#f7f3ec");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function handleBatch2Post(ss, data) {
  var settings = getAdminConfig(ss).settings;
  if (!settings.batch2Open) {
    return jsonOutput({
      ok: false,
      status: "closed",
      code: "BATCH2_CLOSED",
      batch: 2,
      message: "Maaf, pendaftaran PO Batch 2 sedang ditutup oleh Admin."
    });
  }

  var orderId = String(data.orderId || "").trim();
  var name = String(data.customerName || "").trim().slice(0, 80);
  var phone = normalizePhone(data.customerPhone);
  var pickup = String(data.pickupMethod || "").trim();
  var qty = Math.floor(Number(data.quantity));

  var problems = [];
  if (!/^#CLIPSI-B2-[A-Z0-9]{4,12}$/.test(orderId)) problems.push("kode pendaftaran");
  if (name.length < 2) problems.push("nama");
  if (!/^08[1-9][0-9]{7,11}$/.test(phone)) problems.push("nomor WhatsApp");
  if (BATCH2_PICKUP_LOCATIONS.indexOf(pickup) === -1) problems.push("lokasi pengambilan");
  if (!(qty >= 1 && qty <= BATCH2_MAX_QTY)) problems.push("jumlah (1-" + BATCH2_MAX_QTY + ")");
  if (problems.length > 0) {
    return jsonOutput({
      ok: false,
      status: "error",
      code: "INVALID_INPUT",
      batch: 2,
      message: "Data pendaftaran tidak valid: " + problems.join(", ") + "."
    });
  }

  var sheet = getBatch2Sheet(ss);

  // Cegah baris ganda bila browser mengirim ulang kode pendaftaran yang sama (retry koneksi)
  if (sheet.getLastRow() >= 2) {
    var ids = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
    for (var r = 0; r < ids.length; r++) {
      if (String(ids[r][0] || "").trim() === orderId) {
        return jsonOutput({ ok: true, status: "success", duplicate: true, batch: 2, orderId: orderId });
      }
    }
  }

  // Awali teks dengan tanda kutip agar isian pengguna yang diawali "=" tidak dieksekusi sebagai rumus
  function safeText(v) {
    var s = String(v == null ? "" : v).trim() || "-";
    return /^[=+\-@]/.test(s) && s !== "-" ? "'" + s : s;
  }

  sheet.appendRow([
    safeText(data.timestamp || new Date().toLocaleString("id-ID")),
    orderId,
    safeText(name),
    "'" + phone,
    safeText(data.packageType),
    safeText(data.lanyardDesign),
    safeText(data.carabinerDesign),
    qty,
    safeText(data.totalPrice),
    pickup,
    safeText(String(data.notes || "").slice(0, 200)),
    BATCH2_DEFAULT_STATUS
  ]);

  return jsonOutput({ ok: true, status: "success", batch: 2, orderId: orderId });
}

// Jalankan fungsi ini SEKALI dari editor Apps Script (pilih "setupAdminSheet" lalu klik Run)
// untuk otomatis membuat tab "Stok" lengkap dengan dropdown & format rapi!
function setupAdminSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("Stok");
  if (!sheet) {
    sheet = ss.insertSheet("Stok");
  }

  var headers = [["Kunci", "Nilai / Stok Awal", "Status", "Keterangan"]];
  var rows = [
    ["lanyard_topographic", 15, "AUTO", "Lanyard #01 Topographic (Stok awal 15 pcs)"],
    ["lanyard_heritage", 15, "AUTO", "Lanyard #02 Heritage (Stok awal 15 pcs)"],
    ["carabiner_topographic", 15, "AUTO", "Carabiner #01 Topographic (Stok awal 15 pcs)"],
    ["carabiner_heritage", 15, "AUTO", "Carabiner #02 Heritage (Stok awal 15 pcs)"],
    ["po_status", "OPEN", "-", "OPEN = PO dibuka | CLOSED = tutup semua order di website"],
    ["po_close_date", "'2 Desember 2026", "-", "Teks batas tanggal PO yang tampil di website"],
    ["pickup_date", "'3 Desember 2026", "-", "Tanggal pengambilan produk (Acara Market Day) di website"],
    ["carabiner_bundle_threshold", 3, "-", "Jika Status = AUTO, carabiner sisa <= angka ini otomatis Khusus Bundling"],
    ["batch2_status", "CLOSED", "-", "OPEN = pendaftaran PO Batch 2 (tanpa bayar) dibuka | CLOSED = ditutup"],
    ["batch2_close_date", "", "-", "Teks batas pendaftaran PO Batch 2 di website (boleh kosong)"]
  ];

  sheet.clear();
  sheet.getRange(1, 1, 1, 4).setValues(headers).setFontWeight("bold").setBackground("#f7f3ec");
  sheet.getRange(2, 1, rows.length, 4).setValues(rows);
  sheet.setFrozenRows(1);

  // Dropdown validasi untuk Status varian (baris 2-5, kolom C)
  var modeRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["AUTO", "READY", "BUNDLE_ONLY", "CLOSED"], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, 3, 4, 1).setDataValidation(modeRule);

  // Dropdown validasi untuk po_status (baris 6, kolom B)
  var poRule = SpreadsheetApp.newDataValidation()
    .requireValueInList(["OPEN", "CLOSED"], true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(6, 2, 1, 1).setDataValidation(poRule);

  // Dropdown validasi untuk batch2_status (baris 10, kolom B)
  sheet.getRange(10, 2, 1, 1).setDataValidation(poRule);

  sheet.autoResizeColumns(1, 4);
  getBatch2Sheet(ss);
}

function getAdminConfig(ss) {
  var initial = {
    lanyard_topographic: DEFAULT_STOCK.lanyard_topographic,
    lanyard_heritage: DEFAULT_STOCK.lanyard_heritage,
    carabiner_topographic: DEFAULT_STOCK.carabiner_topographic,
    carabiner_heritage: DEFAULT_STOCK.carabiner_heritage
  };
  var modes = {
    lanyard_topographic: "AUTO",
    lanyard_heritage: "AUTO",
    carabiner_topographic: "AUTO",
    carabiner_heritage: "AUTO"
  };
  var settings = {
    poOpen: true,
    poCloseDate: "",
    pickupDate: "",
    carabinerBundleOnlyThreshold: DEFAULT_CARABINER_BUNDLE_THRESHOLD,
    batch2Open: false,
    batch2CloseDate: ""
  };

  // Baca tab "Stok" (Kolom A: Kunci, Kolom B: Nilai/Stok Awal, Kolom C: Status AUTO/READY/BUNDLE_ONLY/CLOSED)
  var stockSheet = ss.getSheetByName("Stok");
  if (stockSheet && stockSheet.getLastRow() >= 2) {
    var sRange = stockSheet.getDataRange();
    var sRows = sRange.getValues();
    var sDisplay = sRange.getDisplayValues();
    for (var i = 1; i < sRows.length; i++) {
      var key = String(sRows[i][0] || "").trim().toLowerCase();
      var rawVal = sRows[i][1];
      var rawMode = sRows[i][2];

      if (Object.prototype.hasOwnProperty.call(initial, key)) {
        var numVal = Number(rawVal);
        if (!isNaN(numVal) && rawVal !== "" && numVal >= 0) {
          initial[key] = Math.floor(numVal);
        }
        if (String(rawMode || "").trim()) {
          modes[key] = normalizeSkuMode(rawMode);
        }
      } else if (key === "po_status") {
        settings.poOpen = parsePoOpenFlag(rawVal);
      } else if (key === "po_close_date") {
        var dtStr = String(sDisplay[i][1] || "").trim();
        if (dtStr) settings.poCloseDate = dtStr;
      } else if (key === "pickup_date") {
        var pkStr = String(sDisplay[i][1] || "").trim();
        if (pkStr) settings.pickupDate = pkStr;
      } else if (key === "carabiner_bundle_threshold") {
        var thr = Number(rawVal);
        if (!isNaN(thr) && rawVal !== "" && thr >= 0) {
          settings.carabinerBundleOnlyThreshold = Math.floor(thr);
        }
      } else if (key === "batch2_status") {
        settings.batch2Open = parseBatch2OpenFlag(rawVal);
      } else if (key === "batch2_close_date") {
        var b2Str = String(sDisplay[i][1] || "").trim();
        if (b2Str) settings.batch2CloseDate = b2Str;
      }
    }
  }

  return {
    initial: initial,
    modes: modes,
    settings: settings
  };
}

function resolveSkuKey(productType, designLabel) {
  var d = String(designLabel || "").trim().toLowerCase();
  if (!d || d === "-") return "";
  if (d.indexOf("topographic") !== -1 || d.indexOf("01") !== -1) {
    return productType + "_topographic";
  }
  if (d.indexOf("heritage") !== -1 || d.indexOf("02") !== -1) {
    return productType + "_heritage";
  }
  return "";
}

function getSkuDisplayName(key) {
  var map = {
    lanyard_topographic: "Lanyard #01 Topographic",
    lanyard_heritage: "Lanyard #02 Heritage",
    carabiner_topographic: "Carabiner #01 Topographic",
    carabiner_heritage: "Carabiner #02 Heritage"
  };
  return map[key] || key;
}

function calculateLiveStock(ss) {
  var cfg = getAdminConfig(ss);
  var initial = cfg.initial;
  var modes = cfg.modes;
  var settings = cfg.settings;
  var sold = {
    lanyard_topographic: 0,
    lanyard_heritage: 0,
    carabiner_topographic: 0,
    carabiner_heritage: 0
  };

  var orderSheet = ss.getSheets()[0];
  var seenOrderIds = {};
  if (orderSheet && orderSheet.getLastRow() >= 2) {
    var rows = orderSheet.getDataRange().getValues();
    for (var i = 1; i < rows.length; i++) {
      var row = rows[i];
      var orderId = String(row[1] || "").trim();
      var status = String(row[13] || "").trim();

      // Lewati pesanan yang dibatalkan / ditolak / refund
      if (/batal|cancel|refund|ditolak|invalid/i.test(status)) continue;

      // Deduplikasi Kode Pesanan agar kasus double submit (misal #CLIPSI-2401) tidak mengurangi stok 2x
      if (orderId && orderId !== "-") {
        if (seenOrderIds[orderId]) continue;
        seenOrderIds[orderId] = true;
      }

      var qty = Math.max(1, Math.floor(Number(row[7]) || 1));
      var lanKey = resolveSkuKey("lanyard", row[5]);
      var carKey = resolveSkuKey("carabiner", row[6]);

      if (lanKey) sold[lanKey] += qty;
      if (carKey) sold[carKey] += qty;
    }
  }

  var remaining = {};
  Object.keys(initial).forEach(function (k) {
    remaining[k] = Math.max(0, initial[k] - sold[k]);
  });

  return {
    ok: true,
    status: "success",
    updatedAt: new Date().toISOString(),
    initial: initial,
    sold: sold,
    remaining: remaining,
    modes: modes,
    settings: settings
  };
}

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
    var data = JSON.parse(e.postData.contents);

    // PO Batch 2 (tanpa pembayaran) dicatat di tab terpisah dan TIDAK mengurangi stok Batch 1
    if (String(data.orderType || "") === "batch2") {
      return handleBatch2Post(ss, data);
    }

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
      sheet.getRange(1, 15).setValue("Bukti Pembayaran").setFontWeight("bold").setBackground("#f7f3ec");
    }

    var incomingOrderId = String(data.orderId || "").trim();

    // 1. Cegah baris duplikat jika koneksi retry mengirim Kode Pesanan yang sama 2x
    if (incomingOrderId && incomingOrderId !== "-" && sheet.getLastRow() >= 2) {
      var existingIds = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
      for (var r = 0; r < existingIds.length; r++) {
        if (String(existingIds[r][0] || "").trim() === incomingOrderId) {
          return ContentService
            .createTextOutput(JSON.stringify({
              ok: true,
              status: "success",
              duplicate: true,
              orderId: incomingOrderId,
              stock: calculateLiveStock(ss)
            }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
    }

    // 2. Validasi aturan admin & stok real-time di dalam lock agar tidak terjadi oversell
    var qty = Math.max(1, Math.floor(Number(data.quantity) || 1));
    var reqLanKey = resolveSkuKey("lanyard", data.lanyardDesign);
    var reqCarKey = resolveSkuKey("carabiner", data.carabinerDesign);
    var stockNow = calculateLiveStock(ss);
    var modes = stockNow.modes || {};
    var settings = stockNow.settings || {};

    // 2a. Cek apakah Pre-Order sedang ditutup oleh Admin di tab "Stok" (po_status = CLOSED)
    if (settings.poOpen === false) {
      return ContentService
        .createTextOutput(JSON.stringify({
          ok: false,
          status: "out_of_stock",
          code: "OUT_OF_STOCK",
          message: "Maaf, Pre-Order Clipsi saat ini sedang ditutup oleh Admin.",
          stock: stockNow
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // 2b. Cek apakah varian yang diminta sedang dinonaktifkan (CLOSED) oleh Admin
    var closedItems = [];
    if (reqLanKey && modes[reqLanKey] === "CLOSED") closedItems.push(getSkuDisplayName(reqLanKey));
    if (reqCarKey && modes[reqCarKey] === "CLOSED") closedItems.push(getSkuDisplayName(reqCarKey));
    if (closedItems.length > 0) {
      return ContentService
        .createTextOutput(JSON.stringify({
          ok: false,
          status: "out_of_stock",
          code: "OUT_OF_STOCK",
          message: "Maaf, " + closedItems.join(" & ") + " saat ini sedang ditutup oleh Admin.",
          stock: stockNow
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // 2c. Cek aturan Khusus Bundling (manual BUNDLE_ONLY atau otomatis AUTO saat carabiner <= threshold)
    var threshold = typeof settings.carabinerBundleOnlyThreshold === "number"
      ? settings.carabinerBundleOnlyThreshold
      : DEFAULT_CARABINER_BUNDLE_THRESHOLD;
    var activeLanTopo = modes.lanyard_topographic === "CLOSED" ? 0 : (stockNow.remaining.lanyard_topographic || 0);
    var activeLanHeri = modes.lanyard_heritage === "CLOSED" ? 0 : (stockNow.remaining.lanyard_heritage || 0);
    var totalLanRem = activeLanTopo + activeLanHeri;

    if (!reqLanKey && reqCarKey) {
      var carMode = modes[reqCarKey] || "AUTO";
      var carRem = stockNow.remaining[reqCarKey] || 0;
      var carLockedBundle =
        carMode === "BUNDLE_ONLY" ||
        (carMode === "AUTO" && threshold > 0 && totalLanRem > 0 && carRem > 0 && carRem <= threshold);
      if (carLockedBundle) {
        return ContentService
          .createTextOutput(JSON.stringify({
            ok: false,
            status: "out_of_stock",
            code: "OUT_OF_STOCK",
            message: getSkuDisplayName(reqCarKey) + " tersisa " + carRem + " pcs dan saat ini khusus pembelian Paket Bundling 2-in-1.",
            stock: stockNow
          }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }

    if (reqLanKey && !reqCarKey && modes[reqLanKey] === "BUNDLE_ONLY") {
      return ContentService
        .createTextOutput(JSON.stringify({
          ok: false,
          status: "out_of_stock",
          code: "OUT_OF_STOCK",
          message: getSkuDisplayName(reqLanKey) + " saat ini khusus pembelian Paket Bundling 2-in-1.",
          stock: stockNow
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var shortages = [];
    if (reqLanKey && stockNow.remaining[reqLanKey] < qty) {
      shortages.push(getSkuDisplayName(reqLanKey) + " (tersisa " + stockNow.remaining[reqLanKey] + " pcs)");
    }
    if (reqCarKey && stockNow.remaining[reqCarKey] < qty) {
      shortages.push(getSkuDisplayName(reqCarKey) + " (tersisa " + stockNow.remaining[reqCarKey] + " pcs)");
    }

    if (shortages.length > 0) {
      return ContentService
        .createTextOutput(JSON.stringify({
          ok: false,
          status: "out_of_stock",
          code: "OUT_OF_STOCK",
          message: "Maaf, stok tidak mencukupi untuk " + shortages.join(" & ") + ".",
          stock: stockNow
        }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var proofUrl = saveProofToDrive(data);

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString("id-ID"),
      incomingOrderId || "-",
      data.customerName || "-",
      "'" + (data.customerPhone || "-"), // Tanda kutip menjaga angka 0 di depan nomor HP
      data.packageType || "-",
      data.lanyardDesign || "-",
      data.carabinerDesign || "-",
      qty,
      data.totalPrice || "-",
      data.amountToPayNow || "-",
      data.paymentScheme || "-",
      data.pickupMethod || "-",
      data.notes || "-",
      data.orderStatus || "Sudah Upload Bukti Pembayaran",
      proofUrl ? "Lihat Bukti Bayar" : "-"
    ]);

    if (proofUrl && proofUrl.indexOf("http") === 0) {
      var lastRow = sheet.getLastRow();
      var richLink = SpreadsheetApp.newRichTextValue()
        .setText("Lihat Bukti Bayar")
        .setLinkUrl(proofUrl)
        .build();
      sheet.getRange(lastRow, 15).setRichTextValue(richLink);
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        ok: true,
        status: "success",
        orderId: incomingOrderId,
        proofUrl: proofUrl,
        stock: calculateLiveStock(ss)
      }))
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
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var action = e && e.parameter ? String(e.parameter.action || "").trim().toLowerCase() : "";

  // Endpoint 1: Cek Stok Real-Time (?action=stock)
  if (action === "stock") {
    return ContentService
      .createTextOutput(JSON.stringify(calculateLiveStock(ss)))
      .setMimeType(ContentService.MimeType.JSON);
  }

  // Endpoint 2: Cek Riwayat Pesanan (?phone=08xxx)
  var phoneQuery = normalizePhone(e && e.parameter ? e.parameter.phone : "");
  if (!phoneQuery || phoneQuery.length < 9) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: "Nomor WhatsApp tidak valid." }))
      .setMimeType(ContentService.MimeType.JSON);
  }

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

  // Sertakan juga pendaftaran PO Batch 2 (tab "PO Batch 2") milik nomor yang sama
  var b2Sheet = ss.getSheetByName(BATCH2_SHEET_NAME);
  if (b2Sheet && b2Sheet.getLastRow() >= 2) {
    var b2Rows = b2Sheet.getDataRange().getValues();
    for (var j = 1; j < b2Rows.length; j++) {
      var b2 = b2Rows[j];
      if (normalizePhone(b2[3]) === phoneQuery) {
        results.push({
          batch: 2,
          orderType: "batch2",
          timestamp: b2[0],
          orderId: b2[1],
          customerName: b2[2],
          packageType: b2[4],
          lanyardDesign: b2[5],
          carabinerDesign: b2[6],
          quantity: b2[7],
          totalPrice: b2[8],
          amountToPayNow: b2[8],
          paymentScheme: "Bayar menyusul (dihubungi Admin)",
          pickupMethod: b2[9],
          orderStatus: b2[11] || BATCH2_DEFAULT_STATUS
        });
      }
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
5. Klik **Deploy** (atau **Manage deployments → Edit → New version** bila memperbarui deployment lama), lalu salin **Web App URL** ke `googleSheetWebhookUrl` di `js/main.js`.
6. **Membuat Panel Admin Tab `Stok` Otomatis (1 Klik)**:
   - Di editor Apps Script, pilih fungsi **`setupAdminSheet`** di dropdown atas, lalu klik **Run (Jalankan)** sekali.
   - Tab **`Stok`** akan otomatis dibuat di Google Sheets lengkap dengan dropdown:
     - **`AUTO`**: normal, otomatis jadi *Khusus Bundling* bila carabiner sisa `<= 3` pcs.
     - **`READY`**: paksa tersedia satuan & bundling (selama stok > 0).
     - **`BUNDLE_ONLY`**: paksa khusus Paket Bundling 2-in-1.
     - **`CLOSED`**: tutup / nonaktifkan varian di website tanpa menghapus data stok.
     - **`po_status` (`OPEN` / `CLOSED`)**: buka atau tutup seluruh Pre-Order website secara instan.
7. **Mengaktifkan PO Batch 2 (Pendaftaran Tanpa Pembayaran)**:
   - Setelah kode di atas di-*paste*, **Deploy → Manage deployments → Edit (ikon pensil) → Version: New version → Deploy** (URL Web App tetap sama, tidak perlu ubah `js/main.js`).
   - Di editor Apps Script, pilih fungsi **`setupBatch2`** lalu klik **Run** sekali. Fungsi ini **tidak menghapus** isi tab `Stok`; hanya menambah baris `batch2_status` & `batch2_close_date` serta membuat tab **`PO Batch 2`** (ditaruh paling akhir).
   - **Jangan** menjalankan ulang `setupAdminSheet` bila tab `Stok` sudah berisi data, karena fungsi itu mengosongkan tab `Stok`.
   - Buka pendaftaran: ubah `batch2_status` menjadi **`OPEN`**. Tombol **"Daftar PO Batch 2"** akan muncul di hero, section Paket, dan banner "PO Ditutup" di formulir Batch 1. Ubah ke **`CLOSED`** untuk menutup.
   - `batch2_close_date` (opsional): teks batas pendaftaran yang tampil di website, misal `'20 Desember 2026`.
   - Pendaftaran Batch 2 **tidak meminta pembayaran** dan **tidak mengurangi stok Batch 1**. Pengambilan hanya di **Kampus SB, Kampus B, atau Kampus C**. Kolom `Status` di tab `PO Batch 2` bisa diubah Admin (misal `Sudah Dihubungi`, `Lunas`) dan langsung terlihat di menu *Cek Riwayat Pesanan*.
8. **Mengaktifkan Notifikasi Email Gratis di Google Sheets**:
   - Di Google Sheets, klik menu **Tools (Alat)** → **Notification settings (Setelan notifikasi)** → **Edit notifications** → pilih *Any changes are made* & *Email - right away*.

### Cara Mengembalikan ke Sistem Lama (Jika Diinginkan)
Jika sewaktu-waktu Anda ingin kembali ke sistem lama (klik tombol langsung membuka WhatsApp / Google Form), cukup buka `js/main.js` lalu ubah:
```javascript
orderMode: "legacy" // Sebelumnya: "web"
```
Seluruh tombol akan otomatis kembali seperti semula!
