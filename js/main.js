/**
 * ============================================================================
 * MAIN.JS — Landing Page Lanyard + Carabiner Telkom University Jakarta
 * Tim / Brand : Kelompok 5 "Minangkabau United"
 * Sistem UI   : design-taste-frontend (tasteskill 2.5)
 * ============================================================================
 * PETUNJUK KUSTOMISASI UNTUK PEMULA:
 * Anda cukup mengubah nilai di dalam objek CONFIG di bawah ini.
 * Seluruh teks harga, nomor WhatsApp, link Google Form, tanggal PO, dan
 * akun sosial media di halaman web akan otomatis menyesuaikan!
 * ============================================================================
 */

const CONFIG = {
  // 1. KONTAK WHATSAPP ADMIN
  // Gunakan format kode negara 62 tanpa tanda "+" atau spasi (contoh: "6281234567890")
  whatsappNumber: "6281228747771", // <-- [GANTI] Nomor WhatsApp Admin untuk link wa.me
  whatsappDisplay: "0812-2874-7771 (Admin Clipsi)", // <-- [GANTI] Tampilan nomor WA di footer
  defaultWaMessage: "Halo Admin, saya mau Pre-Order Lanyard + Carabiner Telkom University dong",

  // 2. SISTEM PEMESANAN WEBSITE & GOOGLE SHEETS WEBHOOK
  // Ubah orderMode menjadi "legacy" jika sewaktu-waktu ingin kembali ke sistem lama (langsung lompat ke WA / Google Form)
  orderMode: "web", // Pilihan: "web" (Form langsung di web + Google Sheets) | "legacy" (Sistem lama WA & GForm)
  maxOrderQty: 5, // Batas maksimal pembelian per pesanan (untuk >5 item diarahkan ke Bulk Order Admin Clipsi)
  googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbyreDTAOFx19ebt9sN-ZqhKDyUIFXyGjkXaEfSkt4sGiJFjPljad84LKJ2Qiiyv2QsqZg/exec", // <-- [GANTI] URL Web App Google Apps Script
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeNFlDy4ZhfU9HAZ2YaCUx3r0td3nBr6Il16fIkiFWhFvYEeg/viewform?usp=dialog", // <-- [CADANGAN] Link Google Form bila orderMode = "legacy"

  // 2b. INFORMASI PEMBAYARAN DI WEB (QRIS DINAMIS OTOMATIS + REKENING)
  payment: {
    confirmationWindow: "1x24 jam",
    qrisMerchantName: "DINTA - MERCANT, JATIASIH",
    qrisNmid: "ID1026535844066",
    qrisStaticPayload:
      "00020101021126610014COM.GO-JEK.WWW01189360091430785370320210G0785370320303UMI51440014ID.CO.QRIS.WWW0215ID10265358440660303UMI5204581253033605802ID5925dinta - mercant, JATIASIH6006BEKASI61051742462070703A0163047107",
    qrisImage: "assets/images/qris-clipsi.png?v=16", // <-- Fallback statis bila canvas tidak tersedia
    accounts: [
      {
        bank: "DANA / GoPay / ShopeePay",
        number: "081228747771",
        holder: "a.n. Muhammad Indra Fata"
      },
      {
        bank: "Bank Jago",
        number: "103770304773",
        holder: "a.n. Muhammad Indra Fata"
      }
    ]
  },

  // 3. HARGA PAKET PRODUK (PLACEHOLDER — GANTI SESUAI HARGA RESMI TIM)
  prices: {
    bundling: "Rp 30.000",       // <-- [GANTI] Harga Paket Bundling (Lanyard + Carabiner)
    bundlingStrike: "Rp 35.000", // <-- [GANTI] Harga normal jika beli terpisah
    lanyardOnly: "Rp 20.000",    // <-- [GANTI] Harga Lanyard Saja
    carabinerOnly: "Rp 15.000"   // <-- [GANTI] Harga Carabiner Saja
  },

  // 4. INFORMASI JADWAL PRE-ORDER, COD & GARANSI
  poCloseDate: "2 Desember 2026", // <-- Batas akhir Open PO
  pickupDate: "3 Desember 2026",  // <-- Tanggal pengambilan produk (Acara Market Day)
  productionEstimate: "7–10 Hari Kerja",   // <-- [GANTI] Estimasi waktu produksi vendor
  codLocation: "Stand Acara Market Day (3 Desember 2026)", // <-- Lokasi pengambilan produk
  dpPolicy: "Bayar Lunas Langsung via QRIS / E-Wallet / Bank Jago", // <-- Ketentuan pembayaran lunas
  warrantyClaimWindow: "2x24 Jam Sejak Pengambilan",    // <-- [GANTI] Batas klaim garansi tukar baru

  // 5. AKUN SOSIAL MEDIA RESMI TIM
  social: {
    instagramUrl: "https://www.instagram.com/clipsi.studio/", // <-- [GANTI] URL Instagram
    instagramHandle: "@clipsi.studio",                        // <-- [GANTI] Username Instagram
    tiktokUrl: "https://tiktok.com/@ISI_USERNAME_TIKTOK",     // <-- [GANTI] URL TikTok
    tiktokHandle: "@clipsi.studio"                            // <-- [GANTI] Username TikTok
  },

  // 6. FOTO PRODUK ASLI CARABINER
  useRealCarabinerPhoto: true,
  carabinerPhotoPath: "assets/images/carabiner-white.jpg?v=31",

  // 7. MANAJEMEN STOK REAL-TIME (Total 60 pcs: 15 pcs per warna per produk)
  stock: {
    enabled: true,
    lowStockThreshold: 3,            // Tampilkan indikator "Hampir Habis" saat sisa <= 3 pcs
    carabinerBundleOnlyThreshold: 3, // Otomatis kunci varian Carabiner khusus Paket Bundling saat sisa <= 3 pcs (selama Lanyard masih ada)
    refreshTtlMs: 15000,             // Cache ringan 15 detik; tetap refresh live saat buka modal & sebelum checkout
    initial: {
      lanyard_topographic: 15,
      lanyard_heritage: 15,
      carabiner_topographic: 15,
      carabiner_heritage: 15
    }
  }
};

/* ============================================================================
   INISIALISASI HALAMAN (BEKERJA BERSAMA ASSETS/SYSTEM.JS & MOTION.JS)
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initBatch2Order(); // Dipasang lebih dulu agar menerima event status Admin dari initDirectWebOrder()
  initDirectWebOrder();
  initDesignLightbox();
  initNavbarActiveState();
  initDesignFilterTabs();
  initFaqAccordion();
  initTasteskillMotionFallbacks();
  initImageFallbacks();
  updateFooterYear();
  clearSystemPlaceholderGuards();
});

window.addEventListener("load", () => {
  clearSystemPlaceholderGuards();
});

/**
 * 1. Menerapkan seluruh nilai CONFIG ke elemen HTML secara otomatis
 */
function applySiteConfig() {
  const textBindings = {
    poCloseDate: CONFIG.poCloseDate,
    pickupDate: CONFIG.pickupDate,
    productionEstimate: CONFIG.productionEstimate,
    codLocation: CONFIG.codLocation,
    dpPolicy: CONFIG.dpPolicy,
    warrantyClaimWindow: CONFIG.warrantyClaimWindow,
    priceBundling: CONFIG.prices.bundling,
    priceBundlingStrike: CONFIG.prices.bundlingStrike,
    priceLanyard: CONFIG.prices.lanyardOnly,
    priceCarabiner: CONFIG.prices.carabinerOnly,
    whatsappDisplay: CONFIG.whatsappDisplay,
    instagramHandle: CONFIG.social.instagramHandle,
    tiktokHandle: CONFIG.social.tiktokHandle
  };

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key && Object.prototype.hasOwnProperty.call(textBindings, key)) {
      el.textContent = textBindings[key];
    }
  });

  // Format link WhatsApp otomatis: https://wa.me/<nomor>?text=<pesan terenkode>
  const cleanNumber = String(CONFIG.whatsappNumber).replace(/[^0-9]/g, "");
  const isWebOrderMode = CONFIG.orderMode === "web";

  document.querySelectorAll(".js-wa-order").forEach((link) => {
    const isWaOnly = link.getAttribute("data-wa-only") === "true";
    const customMsg = link.getAttribute("data-wa-message") || CONFIG.defaultWaMessage;
    const encodedMsg = encodeURIComponent(customMsg);
    link.setAttribute("href", `https://wa.me/${cleanNumber}?text=${encodedMsg}`);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");

    const labelSpan = link.querySelector(".js-btn-label");
    if (labelSpan && link.hasAttribute("data-web-label")) {
      labelSpan.textContent = isWebOrderMode
        ? link.getAttribute("data-web-label")
        : link.getAttribute("data-legacy-label") || labelSpan.textContent;
    }

    if (isWebOrderMode && !isWaOnly) {
      link.removeAttribute("target");
    }
  });

  // Pasang link Google Form Pre-Order (atau ubah ke pembuka Form Web bila orderMode === "web")
  document.querySelectorAll(".js-gdrive-form").forEach((link) => {
    const labelSpan = link.querySelector(".js-btn-label");
    if (link.hasAttribute("data-web-label")) {
      const nextText = isWebOrderMode
        ? link.getAttribute("data-web-label")
        : link.getAttribute("data-legacy-label");
      if (labelSpan && nextText) {
        labelSpan.textContent = nextText;
      } else if (nextText && !link.children.length) {
        link.textContent = nextText;
      }
    }

    if (isWebOrderMode) {
      link.setAttribute("href", "#orderModal");
      link.removeAttribute("target");
    } else {
      link.setAttribute("href", CONFIG.googleFormUrl);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  });

  // Sesuaikan teks langkah pemesanan berdasarkan mode ("web" vs "legacy")
  document.querySelectorAll("[data-web-text]").forEach((el) => {
    el.textContent = isWebOrderMode
      ? el.getAttribute("data-web-text")
      : el.getAttribute("data-legacy-text") || el.textContent;
  });

  // Pasang link Instagram & TikTok
  document.querySelectorAll(".js-ig-link").forEach((link) => {
    link.setAttribute("href", CONFIG.social.instagramUrl);
  });

  document.querySelectorAll(".js-tiktok-link").forEach((link) => {
    link.setAttribute("href", CONFIG.social.tiktokUrl);
  });

  // Ganti gambar carabiner jika foto asli sudah diaktifkan di CONFIG
  if (CONFIG.useRealCarabinerPhoto && CONFIG.carabinerPhotoPath) {
    document.querySelectorAll(".js-carabiner-img").forEach((img) => {
      img.setAttribute("src", CONFIG.carabinerPhotoPath);
      img.setAttribute("alt", "Foto Carabiner Serbaguna Telkom University Jakarta");
    });
  }
}

/**
 * 1a. Sistem Pemesanan Langsung di Web (Tanpa Akun Customer + Integrasi Google Sheets Webhook)
 * - Jika CONFIG.orderMode === "web", klik tombol Pre-Order akan membuka Modal Form di website.
 * - Setelah klik "Kirim Pesanan", data langsung dikirim ke Google Sheets Tim dan halaman menampilkan
 *   Ringkasan Pesanan + QRIS / Nomor Rekening + pesan konfirmasi Admin 1x24 jam.
 */
function initDirectWebOrder() {
  if (CONFIG.orderMode !== "web") return;

  const modal = document.getElementById("orderModal");
  const form = document.getElementById("clipsiOrderForm");
  const successView = document.getElementById("clipsiOrderSuccess");
  if (!modal || !form || !successView) return;

  const pkgOptions = Array.from(form.querySelectorAll(".order-pkg-option"));
  const pkgRadios = Array.from(form.querySelectorAll('input[name="packageType"]'));
  const designsRow = form.querySelector(".order-designs-row");
  const fieldLanyard = document.getElementById("fieldLanyardDesign");
  const fieldCarabiner = document.getElementById("fieldCarabinerDesign");
  const selectLanyard = document.getElementById("lanyardDesign");
  const selectCarabiner = document.getElementById("carabinerDesign");
  const qtyInput = document.getElementById("orderQty");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");
  const qtyLabelEl = document.getElementById("orderQtyLabel");
  const qtyHintEl = document.getElementById("orderQtyHint");
  const modalLiveStockStatus = document.getElementById("modalLiveStockStatus");
  const poClosedBanner = document.getElementById("orderPoClosedBanner");
  const lanyardStockHint = document.getElementById("lanyardStockHint");
  const carabinerStockHint = document.getElementById("carabinerStockHint");
  const carabinerBundleOnlyNotice = document.getElementById("carabinerBundleOnlyNotice");
  const carabinerBundleOnlyText = document.getElementById("carabinerBundleOnlyText");
  const switchToBundleBtn = document.getElementById("switchToBundleBtn");
  const paymentScheme = document.getElementById("paymentScheme");
  const nameInput = document.getElementById("customerName");
  const phoneInput = document.getElementById("customerPhone");
  const pickupSelect = document.getElementById("pickupMethod");
  const notesInput = document.getElementById("customerNotes");
  const errorBox = document.getElementById("orderFormError");
  const totalLabel = document.getElementById("orderTotalLabel");
  const totalAmount = document.getElementById("orderTotalAmount");
  const totalSub = document.getElementById("orderTotalSub");
  const submitBtn = document.getElementById("orderSubmitBtn");
  const submitText = submitBtn?.querySelector(".js-submit-text");

  // Elemen pada tampilan sukses & pembayaran (Step 2)
  const modalTitle = document.getElementById("orderModalTitle");
  const statusBanner = document.getElementById("orderStatusBanner");
  const statusIcon = document.getElementById("orderStatusIcon");
  const statusHeading = document.getElementById("orderStatusHeading");
  const statusPill = document.getElementById("orderStatusPill");
  const confirmNotice = document.getElementById("successConfirmNotice");
  const summaryOrderId = document.getElementById("summaryOrderId");
  const copyOrderIdBtn = document.getElementById("copyOrderIdBtn");
  const summaryCustomer = document.getElementById("summaryCustomer");
  const summaryPhone = document.getElementById("summaryPhone");
  const summaryItems = document.getElementById("summaryItems");
  const summaryPickup = document.getElementById("summaryPickup");
  const summaryPayLabel = document.getElementById("summaryPayLabel");
  const summaryTotalPay = document.getElementById("summaryTotalPay");
  const qrisMerchant = document.getElementById("paymentQrisMerchant");
  const qrisImg = document.getElementById("paymentQrisImg");
  const qrisFallback = document.getElementById("paymentQrisFallback");
  const qrisDownloadLink = document.getElementById("paymentQrisDownload");
  const accountsList = document.getElementById("paymentAccountsList");

  // Elemen validasi bukti pembayaran, navigasi Back & PDF
  const modalTabsWrap = document.getElementById("orderModalTabs");
  const tabBtnOrder = document.getElementById("tabBtnOrder");
  const tabBtnHistory = document.getElementById("tabBtnHistory");
  const historyView = document.getElementById("clipsiOrderHistory");
  const historyPhoneInput = document.getElementById("historyPhoneInput");
  const searchHistoryBtn = document.getElementById("searchHistoryBtn");
  const historyBtnText = searchHistoryBtn?.querySelector(".js-history-btn-text");
  const historyErrorBox = document.getElementById("historyErrorBox");
  const historyResultsList = document.getElementById("historyResultsList");

  const step2BackWrap = document.getElementById("step2BackWrap");
  const backToFormBtn = document.getElementById("backToFormBtn");
  const footerLockHint = document.getElementById("footerLockHint");
  const proofBox = document.getElementById("orderProofBox");
  const proofStatusTag = document.getElementById("proofStatusTag");
  const proofSenderInput = document.getElementById("proofSenderInput");
  const proofFileInput = document.getElementById("proofFileInput");
  const proofUploadZone = document.getElementById("proofUploadZone");
  const proofFileName = document.getElementById("proofFileName");
  const proofPreviewWrap = document.getElementById("proofPreviewWrap");
  const proofPreviewImg = document.getElementById("proofPreviewImg");
  const proofPreviewTitle = document.getElementById("proofPreviewTitle");
  const proofPreviewSub = document.getElementById("proofPreviewSub");
  const proofErrorBox = document.getElementById("orderProofError");
  const verifyProofBtn = document.getElementById("verifyProofBtn");
  const verifyBtnText = verifyProofBtn?.querySelector(".js-verify-text");
  const downloadPdfBtn = document.getElementById("downloadPdfBtn");
  const finishOrderBtn = document.getElementById("finishOrderBtn");
  const orderAgainBtn = document.getElementById("orderAgainBtn");

  // Elemen pemulihan pesanan yang menunggu upload bukti pembayaran
  const pendingOrderBanner = document.getElementById("pendingOrderBanner");
  const pendingBannerTitle = document.getElementById("pendingBannerTitle");
  const pendingBannerSub = document.getElementById("pendingBannerSub");
  const resumePendingFromFormBtn = document.getElementById("resumePendingFromFormBtn");
  const discardPendingFromFormBtn = document.getElementById("discardPendingFromFormBtn");
  const pendingOrderToast = document.getElementById("pendingOrderToast");
  const pendingToastTitle = document.getElementById("pendingToastTitle");
  const pendingToastSub = document.getElementById("pendingToastSub");
  const resumePendingToastBtn = document.getElementById("resumePendingToastBtn");
  const dismissPendingToastBtn = document.getElementById("dismissPendingToastBtn");

  const PENDING_ORDER_KEY = "clipsi_pending_order";
  const HISTORY_ORDERS_KEY = "clipsi_orders_history";

  // State pesanan aktif di Step 2
  let currentOrder = null;
  let uploadedProofDataUrl = "";
  let uploadedProofName = "";
  let isProofVerified = false;
  let isToastDismissedInSession = false;

  // Helper konversi teks Rupiah ("Rp 30.000") ke angka (30000) dan sebaliknya
  const parseRupiah = (str) => Number(String(str || "").replace(/[^0-9]/g, "")) || 0;
  const formatRupiah = (num) => "Rp " + Math.round(num).toLocaleString("id-ID");

  // Helper penyimpanan pesanan menunggu pembayaran agar tidak hilang saat reload/pindah aplikasi M-Banking
  const getPendingOrder = () => {
    try {
      const raw = localStorage.getItem(PENDING_ORDER_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.orderId ? parsed : null;
    } catch {
      return null;
    }
  };

  const upsertHistoryOrder = (order) => {
    if (!order || !order.orderId) return;
    try {
      const savedOrders = JSON.parse(localStorage.getItem(HISTORY_ORDERS_KEY) || "[]");
      const cleanRecord = { ...order };
      delete cleanRecord.autoReopen;
      const existingIdx = savedOrders.findIndex((o) => o.orderId === cleanRecord.orderId);
      if (existingIdx >= 0) {
        savedOrders[existingIdx] = cleanRecord;
      } else {
        savedOrders.unshift(cleanRecord);
      }
      localStorage.setItem(HISTORY_ORDERS_KEY, JSON.stringify(savedOrders.slice(0, 20)));
    } catch {
      // Abaikan bila mode private memblokir localStorage
    }
  };

  const removeUnpaidFromHistory = (orderId) => {
    if (!orderId) return;
    try {
      const savedOrders = JSON.parse(localStorage.getItem(HISTORY_ORDERS_KEY) || "[]");
      const filtered = savedOrders.filter(
        (o) => !(o.orderId === orderId && /menunggu pembayaran/i.test(String(o.orderStatus || "")))
      );
      localStorage.setItem(HISTORY_ORDERS_KEY, JSON.stringify(filtered));
    } catch {
      // Abaikan bila mode private memblokir localStorage
    }
  };

  const updatePendingReminders = () => {
    const pending = getPendingOrder();
    if (!pending) {
      if (pendingOrderBanner) pendingOrderBanner.hidden = true;
      if (pendingOrderToast) pendingOrderToast.hidden = true;
      return;
    }

    const totalTxt = pending.paymentDisplay || pending.amountToPayNow || pending.totalPrice || "";
    if (pendingBannerTitle) {
      pendingBannerTitle.textContent = `Pesanan ${pending.orderId} menunggu bukti bayar`;
    }
    if (pendingBannerSub) {
      pendingBannerSub.textContent = `${pending.customerName || "Pemesan"} · ${totalTxt} — Lanjutkan unggah bukti transfer tanpa isi ulang form.`;
    }
    if (pendingOrderBanner) {
      pendingOrderBanner.hidden = false;
    }

    if (pendingToastTitle) {
      pendingToastTitle.textContent = `Pesanan ${pending.orderId} menunggu bukti bayar`;
    }
    if (pendingToastSub) {
      pendingToastSub.textContent = `Nominal ${totalTxt}. Sudah bayar? Klik untuk unggah bukti.`;
    }
    if (pendingOrderToast) {
      pendingOrderToast.hidden = !modal.hidden || isToastDismissedInSession;
    }
  };

  const savePendingOrder = (order, { autoReopen = true } = {}) => {
    if (!order || !order.orderId) return;
    const record = {
      ...order,
      savedAt: order.savedAt || Date.now(),
      autoReopen
    };
    try {
      localStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(record));
    } catch {
      // Abaikan bila mode private memblokir localStorage
    }
    upsertHistoryOrder(record);
    isToastDismissedInSession = false;
    updatePendingReminders();
  };

  const clearPendingOrder = ({ removeFromHistory = false } = {}) => {
    const existing = getPendingOrder();
    try {
      localStorage.removeItem(PENDING_ORDER_KEY);
    } catch {
      // Abaikan bila mode private
    }
    if (removeFromHistory && existing?.orderId) {
      removeUnpaidFromHistory(existing.orderId);
    }
    updatePendingReminders();
  };

  const getPackageMeta = (pkgValue) => {
    if (pkgValue === "lanyard") {
      return {
        label: "Lanyard Saja",
        unitPrice: parseRupiah(CONFIG.prices.lanyardOnly) || 20000
      };
    }
    if (pkgValue === "carabiner") {
      return {
        label: "Carabiner Saja",
        unitPrice: parseRupiah(CONFIG.prices.carabinerOnly) || 15000
      };
    }
    return {
      label: "Paket Bundling 2-in-1 (Lanyard + Carabiner)",
      unitPrice: parseRupiah(CONFIG.prices.bundling) || 30000
    };
  };

  // Render informasi rekening & QRIS dari CONFIG.payment
  if (qrisMerchant && CONFIG.payment?.qrisMerchantName) {
    qrisMerchant.textContent = CONFIG.payment.qrisMerchantName;
  }
  if (qrisImg && qrisFallback) {
    if (CONFIG.payment?.qrisImage) {
      qrisImg.hidden = false;
      qrisFallback.hidden = true;
      qrisImg.src = CONFIG.payment.qrisImage;
    }
    const showQrisPlaceholder = () => {
      qrisImg.hidden = true;
      qrisFallback.hidden = false;
    };
    qrisImg.addEventListener("error", showQrisPlaceholder);
    if (qrisImg.complete && qrisImg.naturalWidth === 0) {
      showQrisPlaceholder();
    }
  }
  if (accountsList && Array.isArray(CONFIG.payment?.accounts)) {
    accountsList.innerHTML = CONFIG.payment.accounts
      .map(
        (acc) => `
        <div class="order-account-item">
          <div class="order-account-info">
            <span class="order-account-bank">${acc.bank}</span>
            <strong class="order-account-num">${acc.number}</strong>
            <span class="order-account-holder">${acc.holder}</span>
          </div>
          <button type="button" class="order-copy-btn js-copy-acc" data-copy-value="${acc.number}">
            Salin
          </button>
        </div>
      `
      )
      .join("");

    accountsList.querySelectorAll(".js-copy-acc").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy-value") || "";
        navigator.clipboard?.writeText(val);
        const prev = btn.textContent;
        btn.textContent = "Tersalin ✓";
        setTimeout(() => {
          btn.textContent = prev;
        }, 1600);
      });
    });
  }

  // Batas maksimal jumlah pembelian per pesanan (maksimal 5 item)
  const MAX_ORDER_QTY = Number(CONFIG.maxOrderQty) || 5;

  // ==========================================================================
  // MANAJEMEN STOK REAL-TIME (Sinkron Otomatis dengan Google Sheets via Apps Script)
  // ==========================================================================
  const STOCK_CFG = CONFIG.stock || {};
  const STOCK_ENABLED = STOCK_CFG.enabled !== false;
  const LOW_STOCK_THRESHOLD = Number(STOCK_CFG.lowStockThreshold) || 3;
  const CARABINER_BUNDLE_ONLY_THRESHOLD = Math.max(0, Number(STOCK_CFG.carabinerBundleOnlyThreshold ?? 3));
  const STOCK_TTL_MS = Number(STOCK_CFG.refreshTtlMs) || 15000;
  const DEFAULT_INITIAL_STOCK = {
    lanyard_topographic: Number(STOCK_CFG.initial?.lanyard_topographic ?? 15),
    lanyard_heritage: Number(STOCK_CFG.initial?.lanyard_heritage ?? 15),
    carabiner_topographic: Number(STOCK_CFG.initial?.carabiner_topographic ?? 15),
    carabiner_heritage: Number(STOCK_CFG.initial?.carabiner_heritage ?? 15)
  };

  const DEFAULT_SKU_MODES = {
    lanyard_topographic: "AUTO",
    lanyard_heritage: "AUTO",
    carabiner_topographic: "AUTO",
    carabiner_heritage: "AUTO"
  };

  const normalizeSkuMode = (raw) => {
    const s = String(raw || "").trim().toUpperCase().replace(/[\s-]+/g, "_");
    if (!s || s === "AUTO" || s === "OTOMATIS" || s === "NORMAL") return "AUTO";
    if (s === "READY" || s === "AKTIF" || s === "BUKA" || s === "OPEN" || s === "TERSEDIA") return "READY";
    if (s === "BUNDLE_ONLY" || s === "KHUSUS_BUNDLING" || s === "BUNDLING_ONLY" || s === "BUNDLE") return "BUNDLE_ONLY";
    if (s === "CLOSED" || s === "TUTUP" || s === "NONAKTIF" || s === "HABIS" || s === "OFF" || s === "TIDAK_TERSEDIA") return "CLOSED";
    return "AUTO";
  };

  const STOCK_CACHE_KEY = "clipsi_live_stock_cache";
  const STOCK_CACHE_MAX_AGE_MS = 10 * 60 * 1000; // Tampilkan cache terakhir instan (<10 mnt) sambil refresh live di background

  const stockState = {
    status: STOCK_ENABLED ? "loading" : "disabled", // "loading" | "ready" | "fallback" | "disabled"
    isSynced: false,
    initial: { ...DEFAULT_INITIAL_STOCK },
    remaining: { ...DEFAULT_INITIAL_STOCK },
    modes: { ...DEFAULT_SKU_MODES },
    settings: {
      poOpen: true,
      poCloseDate: "",
      pickupDate: "",
      carabinerBundleOnlyThreshold: CARABINER_BUNDLE_ONLY_THRESHOLD,
      batch2Open: false,
      batch2CloseDate: ""
    },
    updatedAt: null,
    lastFetchedAt: 0
  };
  let inFlightStockPromise = null;

  // Bagikan pengaturan Admin (termasuk status PO Batch 2) ke modul lain, misal initBatch2Order()
  const publishAdminSettings = () => {
    document.dispatchEvent(
      new CustomEvent("clipsi:admin-settings", {
        detail: { ...stockState.settings, isSynced: stockState.isSynced }
      })
    );
  };

  // Batch 2 hanya aktif bila Apps Script terbaru mengirim batch2Open === true secara eksplisit
  const applyBatch2Settings = (src) => {
    stockState.settings.batch2Open = Boolean(src && src.batch2Open === true);
    stockState.settings.batch2CloseDate = String((src && src.batch2CloseDate) || "").trim();
  };

  const formatLivePoCloseDate = (raw) => {
    const str = String(raw || "").trim();
    if (!str) return "";
    // Jaga-jaga bila sel tanggal di Google Sheets terdeteksi sebagai objek Date
    // (misal "Sat Dec 05 2026 00:00:00 GMT+0700 (Waktu Indonesia Barat)")
    if (/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+[A-Z][a-z]{2}\s+\d{1,2}\s+\d{4}/i.test(str) || /^\d{4}-\d{2}-\d{2}T/.test(str)) {
      const cleaned = str.replace(/\s*\([^)]*\)\s*$/, "").trim();
      const dt = new Date(cleaned);
      if (!Number.isNaN(dt.getTime())) {
        return dt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      }
    }
    return str;
  };

  const applyLiveAdminSettingsToDom = () => {
    const liveDate = formatLivePoCloseDate(stockState.settings?.poCloseDate) || CONFIG.poCloseDate;
    if (liveDate) {
      document.querySelectorAll('[data-config="poCloseDate"]').forEach((el) => {
        el.textContent = liveDate;
      });
    }

    const livePickupDate = formatLivePoCloseDate(stockState.settings?.pickupDate) || CONFIG.pickupDate;
    if (livePickupDate) {
      document.querySelectorAll('[data-config="pickupDate"]').forEach((el) => {
        el.textContent = livePickupDate;
      });
      const liveCodLoc = `Stand Acara Market Day (${livePickupDate})`;
      CONFIG.codLocation = liveCodLoc;
      document.querySelectorAll('[data-config="codLocation"]').forEach((el) => {
        el.textContent = liveCodLoc;
      });
      if (pickupSelect && pickupSelect.options.length > 0) {
        const pickupLabel = `Ambil saat Acara Market Day (${livePickupDate})`;
        pickupSelect.options[0].value = pickupLabel;
        pickupSelect.options[0].textContent = pickupLabel;
      }
    }
  };

  const loadCachedStock = () => {
    if (!STOCK_ENABLED) return false;
    try {
      const raw = localStorage.getItem(STOCK_CACHE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.remaining || !parsed.savedAt) return false;
      if (Date.now() - Number(parsed.savedAt) > STOCK_CACHE_MAX_AGE_MS) return false;
      const keys = ["lanyard_topographic", "lanyard_heritage", "carabiner_topographic", "carabiner_heritage"];
      if (!keys.every((k) => typeof parsed.remaining[k] === "number" && !Number.isNaN(parsed.remaining[k]))) {
        return false;
      }
      keys.forEach((k) => {
        stockState.remaining[k] = Math.max(0, Math.floor(parsed.remaining[k]));
        if (parsed.initial && typeof parsed.initial[k] === "number") {
          stockState.initial[k] = Math.max(0, Math.floor(parsed.initial[k]));
        }
        stockState.modes[k] = parsed.modes && parsed.modes[k] ? normalizeSkuMode(parsed.modes[k]) : "AUTO";
      });
      if (parsed.settings && typeof parsed.settings === "object") {
        stockState.settings.poOpen = parsed.settings.poOpen !== false;
        stockState.settings.poCloseDate = String(parsed.settings.poCloseDate || "").trim();
        stockState.settings.pickupDate = String(parsed.settings.pickupDate || "").trim();
        if (typeof parsed.settings.carabinerBundleOnlyThreshold === "number" && !Number.isNaN(parsed.settings.carabinerBundleOnlyThreshold)) {
          stockState.settings.carabinerBundleOnlyThreshold = Math.max(0, Math.floor(parsed.settings.carabinerBundleOnlyThreshold));
        }
        applyBatch2Settings(parsed.settings);
      }
      stockState.status = "ready";
      stockState.isSynced = true;
      stockState.updatedAt = parsed.updatedAt || null;
      applyLiveAdminSettingsToDom();
      publishAdminSettings();
      return true;
    } catch {
      return false;
    }
  };

  const saveCachedStock = () => {
    try {
      localStorage.setItem(
        STOCK_CACHE_KEY,
        JSON.stringify({
          initial: stockState.initial,
          remaining: stockState.remaining,
          modes: stockState.modes,
          settings: stockState.settings,
          updatedAt: stockState.updatedAt,
          savedAt: Date.now()
        })
      );
    } catch {
      // Abaikan bila mode private memblokir localStorage
    }
  };

  const resolveSkuKey = (productType, designLabel) => {
    const d = String(designLabel || "").trim().toLowerCase();
    if (!d || d === "-") return "";
    if (d.includes("heritage") || d.includes("02")) return `${productType}_heritage`;
    if (d.includes("topographic") || d.includes("01")) return `${productType}_topographic`;
    return "";
  };

  const getSkuLabel = (skuKey) => {
    const map = {
      lanyard_topographic: "Lanyard #01 Topographic",
      lanyard_heritage: "Lanyard #02 Heritage",
      carabiner_topographic: "Carabiner #01 Topographic",
      carabiner_heritage: "Carabiner #02 Heritage"
    };
    return map[skuKey] || skuKey;
  };

  const getSkuMode = (skuKey) => {
    if (!skuKey || !stockState.modes) return "AUTO";
    return normalizeSkuMode(stockState.modes[skuKey]);
  };

  const isSkuClosedByAdmin = (skuKey) => {
    return STOCK_ENABLED && stockState.isSynced && getSkuMode(skuKey) === "CLOSED";
  };

  const isPoClosedByAdmin = () => {
    return STOCK_ENABLED && stockState.isSynced && stockState.settings?.poOpen === false;
  };

  const getRawRemainingStock = (skuKey) => {
    if (!skuKey || !Object.prototype.hasOwnProperty.call(stockState.remaining, skuKey)) return 0;
    return Math.max(0, Math.floor(Number(stockState.remaining[skuKey]) || 0));
  };

  const getRemainingStock = (skuKey) => {
    if (isSkuClosedByAdmin(skuKey)) return 0;
    return getRawRemainingStock(skuKey);
  };

  // Aturan Khusus Bundling (terintegrasi dengan tab Admin "Stok" di Google Sheets):
  // - Mode "CLOSED": nonaktif (bukan bundle-only)
  // - Mode "READY": selalu boleh dibeli satuan (selama stok > 0)
  // - Mode "BUNDLE_ONLY": paksa khusus Paket Bundling 2-in-1
  // - Mode "AUTO": khusus Carabiner, otomatis jadi Khusus Bundling saat sisa <= threshold & Lanyard masih ada
  const isSkuBundleOnly = (skuKey) => {
    if (!STOCK_ENABLED || !stockState.isSynced || !skuKey) return false;
    if (isSkuClosedByAdmin(skuKey)) return false;
    const rem = getRemainingStock(skuKey);
    if (rem <= 0) return false;

    const mode = getSkuMode(skuKey);
    if (mode === "READY") return false;
    if (mode === "BUNDLE_ONLY") return true;

    // Mode AUTO: terapkan batas otomatis hanya untuk varian Carabiner
    const threshold = Math.max(
      0,
      Number(stockState.settings?.carabinerBundleOnlyThreshold ?? CARABINER_BUNDLE_ONLY_THRESHOLD)
    );
    if (!skuKey.startsWith("carabiner_") || threshold <= 0 || rem > threshold) return false;
    const totalLanyard = getRemainingStock("lanyard_topographic") + getRemainingStock("lanyard_heritage");
    return totalLanyard > 0;
  };

  const isCarabinerBundleOnly = (skuKey) => isSkuBundleOnly(skuKey);

  const getStockSummary = () => {
    const poClosed = isPoClosedByAdmin();
    const lanTopo = getRemainingStock("lanyard_topographic");
    const lanHeri = getRemainingStock("lanyard_heritage");
    const carTopo = getRemainingStock("carabiner_topographic");
    const carHeri = getRemainingStock("carabiner_heritage");
    const totalLanyard = lanTopo + lanHeri;
    const totalCarabiner = carTopo + carHeri;
    const maxBundling = Math.min(totalLanyard, totalCarabiner);

    const lanTopoBundleOnly = isSkuBundleOnly("lanyard_topographic");
    const lanHeriBundleOnly = isSkuBundleOnly("lanyard_heritage");
    const totalLanyardStandalone = (lanTopoBundleOnly ? 0 : lanTopo) + (lanHeriBundleOnly ? 0 : lanHeri);
    const lanyardAllBundleOnly = totalLanyard > 0 && totalLanyardStandalone === 0;

    const carTopoBundleOnly = isSkuBundleOnly("carabiner_topographic");
    const carHeriBundleOnly = isSkuBundleOnly("carabiner_heritage");
    const carTopoStandalone = carTopoBundleOnly ? 0 : carTopo;
    const carHeriStandalone = carHeriBundleOnly ? 0 : carHeri;
    const totalCarabinerStandalone = carTopoStandalone + carHeriStandalone;
    const carabinerAllBundleOnly = totalCarabiner > 0 && totalCarabinerStandalone === 0;

    return {
      poClosed,
      lanTopo,
      lanHeri,
      carTopo,
      carHeri,
      totalLanyard,
      totalCarabiner,
      lanTopoBundleOnly,
      lanHeriBundleOnly,
      totalLanyardStandalone,
      lanyardAllBundleOnly,
      carTopoBundleOnly,
      carHeriBundleOnly,
      carTopoStandalone,
      carHeriStandalone,
      totalCarabinerStandalone,
      carabinerAllBundleOnly,
      maxBundling,
      totalAll: totalLanyard + totalCarabiner,
      bundlingAvailable: !poClosed && maxBundling > 0,
      lanyardAvailable: !poClosed && totalLanyardStandalone > 0,
      carabinerAvailable: !poClosed && totalCarabinerStandalone > 0
    };
  };

  const getAvailableForSelection = (pkgVal, lanyardVal, carabinerVal) => {
    if (!STOCK_ENABLED || !stockState.isSynced) return MAX_ORDER_QTY;
    if (isPoClosedByAdmin()) return 0;
    if (pkgVal === "lanyard") {
      const lanKey = resolveSkuKey("lanyard", lanyardVal);
      if (isSkuBundleOnly(lanKey)) return 0;
      return getRemainingStock(lanKey);
    }
    if (pkgVal === "carabiner") {
      const carKey = resolveSkuKey("carabiner", carabinerVal);
      if (isSkuBundleOnly(carKey)) return 0;
      return getRemainingStock(carKey);
    }
    const lanRem = getRemainingStock(resolveSkuKey("lanyard", lanyardVal));
    const carRem = getRemainingStock(resolveSkuKey("carabiner", carabinerVal));
    return Math.min(lanRem, carRem);
  };

  const setPillVisual = (el, text, mode) => {
    if (!el) return;
    el.textContent = text;
    el.classList.remove("is-loading", "is-low", "is-out", "is-bundle-only");
    if (mode === "loading" || mode === "low" || mode === "out" || mode === "bundle-only") {
      el.classList.add(`is-${mode}`);
    }
  };

  const setCtaAvailability = (selector, isAvailable, defaultLabel, soldOutLabel = "Stok Habis", { bundleRedirect = false } = {}) => {
    document.querySelectorAll(selector).forEach((btn) => {
      if (!btn.dataset.defaultCtaLabel) {
        const labelNode = btn.querySelector(".js-stock-cta-label");
        btn.dataset.defaultCtaLabel = (labelNode ? labelNode.textContent : btn.textContent || defaultLabel).trim();
      }
      const targetLabel = isAvailable ? btn.dataset.defaultCtaLabel || defaultLabel : soldOutLabel;
      const labelNode = btn.querySelector(".js-stock-cta-label");
      if (labelNode) {
        labelNode.textContent = targetLabel;
      } else {
        btn.textContent = targetLabel;
      }
      btn.dataset.bundleRedirect = bundleRedirect ? "true" : "";
      btn.classList.toggle("is-sold-out", !isAvailable && !bundleRedirect);
      btn.setAttribute("aria-disabled", String(!isAvailable && !bundleRedirect));
    });
  };

  const syncSelectWithStock = (selectEl, productType, hintEl, pkgVal = "bundling") => {
    if (!selectEl) return;
    const baseLabels = {
      "#01 Topographic": "#01 Topographic (Hitam-Putih)",
      "#02 Heritage": "#02 Heritage (Merah-Krem)"
    };
    const isStandaloneProduct = pkgVal === productType;
    const isStandaloneCarabiner = productType === "carabiner" && pkgVal === "carabiner";
    const poClosed = isPoClosedByAdmin();
    const bundleOnlyList = [];

    const options = Array.from(selectEl.options);
    options.forEach((opt) => {
      const base = baseLabels[opt.value] || opt.value;
      const skuKey = resolveSkuKey(productType, opt.value);
      if (!STOCK_ENABLED || !stockState.isSynced) {
        opt.textContent = base;
        opt.disabled = false;
        return;
      }
      const closedByAdmin = isSkuClosedByAdmin(skuKey);
      const rem = getRemainingStock(skuKey);
      const bundleOnly = isSkuBundleOnly(skuKey);
      if (bundleOnly) {
        bundleOnlyList.push({ value: opt.value, rem });
      }

      if (poClosed) {
        opt.textContent = `${base} — PO Ditutup`;
        opt.disabled = true;
      } else if (closedByAdmin) {
        opt.textContent = `${base} — Tidak Tersedia`;
        opt.disabled = true;
      } else if (rem <= 0) {
        opt.textContent = `${base} — HABIS`;
        opt.disabled = true;
      } else if (bundleOnly && isStandaloneProduct) {
        opt.textContent = `${base} — Khusus Bundling (sisa ${rem})`;
        opt.disabled = true;
      } else if (bundleOnly) {
        opt.textContent = `${base} — Sisa ${rem} (Khusus Bundling)`;
        opt.disabled = false;
      } else if (rem <= LOW_STOCK_THRESHOLD) {
        opt.textContent = `${base} — Sisa ${rem} (Hampir Habis)`;
        opt.disabled = false;
      } else {
        opt.textContent = `${base} — Sisa ${rem}`;
        opt.disabled = false;
      }
    });

    // Bila opsi yang sedang terpilih habis atau terkunci khusus bundling, otomatis pindah ke varian lain yang tersedia
    const selectedOpt = options.find((o) => o.value === selectEl.value);
    if (selectedOpt && selectedOpt.disabled) {
      const firstAvail = options.find((o) => !o.disabled);
      if (firstAvail) {
        selectEl.value = firstAvail.value;
      }
    }

    if (hintEl) {
      hintEl.classList.remove("is-low", "is-out", "is-bundle-only");
      if (!STOCK_ENABLED || stockState.status === "fallback") {
        hintEl.textContent = "";
      } else if (!stockState.isSynced) {
        hintEl.textContent = "Memuat sisa stok...";
      } else if (poClosed) {
        hintEl.textContent = "Pre-Order sedang ditutup oleh Admin.";
        hintEl.classList.add("is-out");
      } else {
        const activeKey = resolveSkuKey(productType, selectEl.value);
        const closedByAdmin = isSkuClosedByAdmin(activeKey);
        const rem = getRemainingStock(activeKey);
        const activeBundleOnly = isSkuBundleOnly(activeKey);
        if (closedByAdmin) {
          hintEl.textContent = "Varian ini sementara ditutup oleh Admin.";
          hintEl.classList.add("is-out");
        } else if (rem <= 0) {
          hintEl.textContent = "Stok varian ini habis.";
          hintEl.classList.add("is-out");
        } else if (activeBundleOnly && isStandaloneProduct) {
          hintEl.textContent = `Tersisa ${rem} pcs — khusus Paket Bundling 2-in-1.`;
          hintEl.classList.add("is-bundle-only");
        } else if (activeBundleOnly) {
          hintEl.textContent = `Sisa ${rem} pcs — Eksklusif di Paket Bundling 2-in-1`;
          hintEl.classList.add("is-bundle-only");
        } else if (rem <= LOW_STOCK_THRESHOLD) {
          hintEl.textContent = `Hampir habis — tersisa ${rem} pcs`;
          hintEl.classList.add("is-low");
        } else {
          hintEl.textContent = `Tersedia — sisa ${rem} pcs`;
        }
      }
    }

    // Tampilkan banner pintasan "Pindah ke Bundling" saat user pilih Carabiner Saja dan ada varian yg khusus bundling
    if (productType === "carabiner" && carabinerBundleOnlyNotice && carabinerBundleOnlyText) {
      const s = getStockSummary();
      if (!poClosed && isStandaloneCarabiner && stockState.isSynced && bundleOnlyList.length > 0 && s.bundlingAvailable) {
        const summaryText = bundleOnlyList
          .map((item) => `${item.value} (sisa ${item.rem} pcs)`)
          .join(" & ");
        carabinerBundleOnlyText.textContent = `Carabiner ${summaryText} khusus pembelian Paket Bundling 2-in-1.`;
        if (switchToBundleBtn) {
          switchToBundleBtn.dataset.targetCarabiner = bundleOnlyList[0].value;
        }
        carabinerBundleOnlyNotice.hidden = false;
      } else {
        carabinerBundleOnlyNotice.hidden = true;
      }
    }
  };

  const renderStockUI = () => {
    if (!STOCK_ENABLED) return;
    applyLiveAdminSettingsToDom();
    const s = getStockSummary();
    const isReady = stockState.isSynced;
    const isLoading = stockState.status === "loading";
    const poClosed = isReady && s.poClosed;

    if (poClosedBanner) {
      poClosedBanner.hidden = !poClosed;
    }

    // 1. Update badge stok pada kartu Desain (#desain) & kartu Paket (#paket)
    document.querySelectorAll("[data-stock-sku]").forEach((el) => {
      const skuKey = el.getAttribute("data-stock-sku") || "";
      const isInDesignCard = Boolean(el.closest(".design-stock-row"));
      const prefix = isInDesignCard
        ? skuKey.startsWith("lanyard")
          ? "Lanyard"
          : "Carabiner"
        : skuKey.endsWith("topographic")
          ? "#01 Topographic"
          : "#02 Heritage";

      if (isLoading) {
        setPillVisual(el, `${prefix}: memuat...`, "loading");
        return;
      }
      if (!isReady) {
        setPillVisual(el, `${prefix}: Tersedia`, "ok");
        return;
      }
      if (poClosed) {
        setPillVisual(el, `${prefix}: PO Ditutup`, "out");
        return;
      }
      if (isSkuClosedByAdmin(skuKey)) {
        setPillVisual(el, `${prefix}: Tidak Tersedia`, "out");
        return;
      }
      const rem = getRemainingStock(skuKey);
      const bundleOnly = isSkuBundleOnly(skuKey);
      if (rem <= 0) {
        setPillVisual(el, `${prefix}: Habis`, "out");
      } else if (bundleOnly) {
        const label = isInDesignCard
          ? `${prefix}: Sisa ${rem} · Khusus Bundling`
          : `${prefix}: Khusus Bundling (sisa ${rem})`;
        setPillVisual(el, label, "bundle-only");
      } else if (rem <= LOW_STOCK_THRESHOLD) {
        setPillVisual(el, `${prefix}: Sisa ${rem} pcs`, "low");
      } else {
        setPillVisual(el, `${prefix}: Sisa ${rem} pcs`, "ok");
      }
    });

    // 2. Update ringkasan stok kartu Paket Bundling 2-in-1
    document.querySelectorAll('[data-stock-summary="bundling"]').forEach((el) => {
      if (isLoading) {
        setPillVisual(el, "Memuat stok live...", "loading");
      } else if (!isReady) {
        setPillVisual(el, "Stok Ready · Siap Dipesan", "ok");
      } else if (poClosed) {
        setPillVisual(el, "Pre-Order Sedang Ditutup", "out");
      } else if (!s.bundlingAvailable) {
        setPillVisual(el, "Stok Paket Bundling Habis", "out");
      } else if (s.maxBundling <= LOW_STOCK_THRESHOLD) {
        setPillVisual(el, `Hampir Habis · Tersisa ${s.maxBundling} set`, "low");
      } else {
        setPillVisual(el, `Tersedia · Lanyard ${s.totalLanyard} · Carabiner ${s.totalCarabiner}`, "ok");
      }
    });

    // 3. Status teks Hero/Modal + tombol & kartu di seluruh halaman
    const bundlingOk = !isReady || s.bundlingAvailable;
    const lanyardOk = !isReady || s.lanyardAvailable;
    const carabinerOk = !isReady || s.carabinerAvailable;
    const anyOrderOk = !isReady || (!poClosed && (s.bundlingAvailable || s.lanyardAvailable || s.carabinerAvailable));
    const lanyardBundleOnlyAll = isReady && !poClosed && s.lanyardAllBundleOnly && s.bundlingAvailable;
    const carabinerBundleOnlyAll = isReady && !poClosed && s.carabinerAllBundleOnly && s.bundlingAvailable;
    const topoAnyOk = !isReady || (!poClosed && (s.lanTopo > 0 || s.carTopo > 0));
    const heriAnyOk = !isReady || (!poClosed && (s.lanHeri > 0 || s.carHeri > 0));

    document.querySelectorAll("[data-po-status-text]").forEach((el) => {
      if (poClosed) {
        el.textContent = "Pre-Order Ditutup";
      } else if (isReady && !anyOrderOk) {
        el.textContent = "Stok Pre-Order Habis";
      } else {
        el.textContent = "Pre-Order Dibuka";
      }
    });

    setCtaAvailability(
      '[data-stock-cta="global-order"]',
      anyOrderOk,
      "Pre-Order Sekarang",
      poClosed ? "Pre-Order Ditutup" : "Stok PO Habis"
    );

    document.querySelector('[data-pkg-card="bundling"]')?.classList.toggle("is-sold-out", !bundlingOk);
    document
      .querySelector('[data-pkg-card="lanyard"]')
      ?.classList.toggle("is-sold-out", !lanyardOk && !lanyardBundleOnlyAll);
    document
      .querySelector('[data-pkg-card="carabiner"]')
      ?.classList.toggle("is-sold-out", !carabinerOk && !carabinerBundleOnlyAll);

    setCtaAvailability(
      '[data-stock-cta="pkg-bundling"]',
      bundlingOk,
      "Pre-Order Paket Bundling",
      poClosed ? "Pre-Order Ditutup" : "Stok Bundling Habis"
    );
    setCtaAvailability(
      '[data-stock-cta="pkg-lanyard"]',
      lanyardOk,
      "Pesan Lanyard Saja",
      poClosed ? "Pre-Order Ditutup" : lanyardBundleOnlyAll ? "Khusus Paket Bundling" : "Stok Lanyard Habis",
      { bundleRedirect: lanyardBundleOnlyAll }
    );
    setCtaAvailability(
      '[data-stock-cta="pkg-carabiner"]',
      carabinerOk,
      "Pesan Carabiner Saja",
      poClosed ? "Pre-Order Ditutup" : carabinerBundleOnlyAll ? "Khusus Paket Bundling" : "Stok Carabiner Habis",
      { bundleRedirect: carabinerBundleOnlyAll }
    );
    setCtaAvailability(
      '[data-stock-cta="design-topographic"]',
      topoAnyOk,
      "Pilih #01 Topographic",
      poClosed ? "Pre-Order Ditutup" : "#01 Topographic Tidak Tersedia"
    );
    setCtaAvailability(
      '[data-stock-cta="design-heritage"]',
      heriAnyOk,
      "Pilih #02 Heritage",
      poClosed ? "Pre-Order Ditutup" : "#02 Heritage Tidak Tersedia"
    );

    // 4. Update indikator live stock di dalam Modal Form Order
    if (modalLiveStockStatus) {
      if (isLoading) {
        setPillVisual(modalLiveStockStatus, "Stok Live: memuat...", "loading");
      } else if (!isReady) {
        setPillVisual(modalLiveStockStatus, "Stok Ready · Siap PO", "ok");
      } else if (poClosed) {
        setPillVisual(modalLiveStockStatus, "Pre-Order Ditutup", "out");
      } else if (s.totalAll <= 0) {
        setPillVisual(modalLiveStockStatus, "Stok Live: Semua Habis", "out");
      } else if (s.totalAll <= 6) {
        setPillVisual(modalLiveStockStatus, `Stok Live: Sisa ${s.totalAll} pcs`, "low");
      } else {
        setPillVisual(modalLiveStockStatus, `Stok Live: ${s.totalAll} pcs tersedia`, "ok");
      }
    }

    const pkgStockMap = {
      bundling: { available: bundlingOk, count: s.maxBundling, unit: "set", bundleOnlyAll: false },
      lanyard: {
        available: lanyardOk,
        count: s.totalLanyardStandalone,
        unit: "pcs",
        bundleOnlyAll: lanyardBundleOnlyAll
      },
      carabiner: {
        available: carabinerOk,
        count: s.totalCarabinerStandalone,
        unit: "pcs",
        bundleOnlyAll: carabinerBundleOnlyAll
      }
    };

    pkgOptions.forEach((labelEl) => {
      const radio = labelEl.querySelector('input[type="radio"]');
      const pkgKey = radio?.value || "";
      const meta = pkgStockMap[pkgKey];
      if (!meta || !radio) return;

      const stockLine = labelEl.querySelector(`[data-modal-pkg-stock="${pkgKey}"]`);
      const badgeEl = labelEl.querySelector(`[data-modal-pkg-badge="${pkgKey}"]`);

      radio.disabled = isReady && !meta.available;
      labelEl.classList.toggle("is-sold-out", isReady && !meta.available);
      labelEl.classList.toggle("is-bundle-only", Boolean(isReady && meta.bundleOnlyAll));

      if (badgeEl) {
        if (pkgKey === "bundling") {
          badgeEl.textContent = poClosed ? "Ditutup" : isReady && !meta.available ? "Habis" : "Hemat";
          badgeEl.classList.toggle("order-pkg-badge--soldout", isReady && !meta.available);
        } else if (isReady && meta.bundleOnlyAll) {
          badgeEl.textContent = "Khusus Bundling";
          badgeEl.classList.remove("order-pkg-badge--soldout");
          badgeEl.classList.add("order-pkg-badge--bundleonly");
          badgeEl.hidden = false;
        } else {
          badgeEl.textContent = poClosed ? "Ditutup" : "Habis";
          badgeEl.classList.add("order-pkg-badge--soldout");
          badgeEl.classList.remove("order-pkg-badge--bundleonly");
          badgeEl.hidden = !(isReady && !meta.available);
        }
      }

      if (stockLine) {
        stockLine.classList.remove("is-low", "is-out", "is-bundle-only");
        if (isLoading) {
          stockLine.textContent = "Memuat stok...";
        } else if (!isReady) {
          stockLine.textContent = "Tersedia";
        } else if (poClosed) {
          stockLine.textContent = "PO Ditutup";
          stockLine.classList.add("is-out");
        } else if (meta.bundleOnlyAll) {
          stockLine.textContent = "Tersedia di Paket Bundling";
          stockLine.classList.add("is-bundle-only");
        } else if (!meta.available) {
          stockLine.textContent = "Tidak Tersedia";
          stockLine.classList.add("is-out");
        } else if (meta.count <= LOW_STOCK_THRESHOLD) {
          stockLine.textContent = `Sisa ${meta.count} ${meta.unit} (Hampir habis)`;
          stockLine.classList.add("is-low");
        } else {
          stockLine.textContent = `Tersedia · Sisa ${meta.count} ${meta.unit}`;
        }
      }
    });

    // Jika paket yang sedang tercentang habis / khusus bundling, pindah otomatis ke paket lain yang tersedia
    const checkedRadio = pkgRadios.find((r) => r.checked);
    if (checkedRadio && checkedRadio.disabled) {
      const nextAvailRadio = pkgRadios.find((r) => !r.disabled);
      if (nextAvailRadio) {
        nextAvailRadio.checked = true;
      }
    }

    const activePkg = (pkgRadios.find((r) => r.checked) || pkgRadios[0])?.value || "bundling";
    syncSelectWithStock(selectLanyard, "lanyard", lanyardStockHint, activePkg);
    syncSelectWithStock(selectCarabiner, "carabiner", carabinerStockHint, activePkg);
  };

  const applyStockPayload = (payload) => {
    if (!payload || !payload.remaining) return false;
    const rem = payload.remaining;
    const keys = ["lanyard_topographic", "lanyard_heritage", "carabiner_topographic", "carabiner_heritage"];
    const hasAll = keys.every((k) => typeof rem[k] === "number" && !Number.isNaN(rem[k]));
    if (!hasAll) return false;

    keys.forEach((k) => {
      stockState.remaining[k] = Math.max(0, Math.floor(rem[k]));
      if (payload.initial && typeof payload.initial[k] === "number") {
        stockState.initial[k] = Math.max(0, Math.floor(payload.initial[k]));
      }
      stockState.modes[k] = payload.modes && payload.modes[k] ? normalizeSkuMode(payload.modes[k]) : "AUTO";
    });

    if (payload.settings && typeof payload.settings === "object") {
      stockState.settings.poOpen = payload.settings.poOpen !== false;
      stockState.settings.poCloseDate = String(payload.settings.poCloseDate || "").trim();
      stockState.settings.pickupDate = String(payload.settings.pickupDate || "").trim();
      if (
        typeof payload.settings.carabinerBundleOnlyThreshold === "number" &&
        !Number.isNaN(payload.settings.carabinerBundleOnlyThreshold)
      ) {
        stockState.settings.carabinerBundleOnlyThreshold = Math.max(
          0,
          Math.floor(payload.settings.carabinerBundleOnlyThreshold)
        );
      } else {
        stockState.settings.carabinerBundleOnlyThreshold = CARABINER_BUNDLE_ONLY_THRESHOLD;
      }
      applyBatch2Settings(payload.settings);
    } else {
      stockState.settings.poOpen = true;
      stockState.settings.poCloseDate = "";
      stockState.settings.pickupDate = "";
      stockState.settings.carabinerBundleOnlyThreshold = CARABINER_BUNDLE_ONLY_THRESHOLD;
      applyBatch2Settings(null);
    }

    stockState.status = "ready";
    stockState.isSynced = true;
    stockState.updatedAt = payload.updatedAt || new Date().toISOString();
    stockState.lastFetchedAt = Date.now();
    applyLiveAdminSettingsToDom();
    saveCachedStock();
    publishAdminSettings();

    renderStockUI();
    updateFormState();
    return true;
  };

  const fetchLiveStock = async ({ force = false, timeoutMs = 15000 } = {}) => {
    if (!STOCK_ENABLED) return stockState;
    const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();
    const isWebhookConfigured =
      webhookUrl.startsWith("https://script.google.com/") && !webhookUrl.includes("ISI_URL_APPS_SCRIPT");
    if (!isWebhookConfigured) {
      stockState.status = "fallback";
      renderStockUI();
      return stockState;
    }

    if (!force && stockState.isSynced && Date.now() - stockState.lastFetchedAt < STOCK_TTL_MS) {
      return stockState;
    }
    if (inFlightStockPromise) {
      return inFlightStockPromise;
    }

    if (!stockState.isSynced) {
      stockState.status = "loading";
      renderStockUI();
    }

    inFlightStockPromise = (async () => {
      const maxAttempts = 2;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
          // Gunakan simple CORS GET tanpa header kustom/cache-control agar tidak memicu preflight OPTIONS di Google Apps Script
          const res = await fetch(`${webhookUrl}?action=stock&_t=${Date.now()}`, {
            method: "GET",
            redirect: "follow",
            signal: controller.signal
          });
          if (res.ok) {
            const text = await res.text();
            let data = null;
            try {
              data = JSON.parse(text);
            } catch {
              data = null;
            }
            if (applyStockPayload(data)) {
              clearTimeout(timer);
              inFlightStockPromise = null;
              return stockState;
            }
          }
        } catch (err) {
          console.warn(`Percobaan ambil stok live ke-${attempt} gagal:`, err);
        } finally {
          clearTimeout(timer);
        }
        if (attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 1200));
        }
      }

      if (!stockState.isSynced) {
        stockState.status = "fallback";
        renderStockUI();
      }
      inFlightStockPromise = null;
      return stockState;
    })();

    return inFlightStockPromise;
  };

  // Update tampilan pilihan desain & kalkulasi harga saat paket/jumlah/skema bayar berubah
  const updateFormState = () => {
    const selectedRadio = pkgRadios.find((r) => r.checked) || pkgRadios[0];
    const pkgVal = selectedRadio ? selectedRadio.value : "bundling";

    pkgOptions.forEach((labelEl) => {
      const radio = labelEl.querySelector('input[type="radio"]');
      labelEl.classList.toggle("is-selected", Boolean(radio?.checked && !radio?.disabled));
    });

    const showLanyard = pkgVal === "bundling" || pkgVal === "lanyard";
    const showCarabiner = pkgVal === "bundling" || pkgVal === "carabiner";

    if (fieldLanyard) fieldLanyard.hidden = !showLanyard;
    if (fieldCarabiner) fieldCarabiner.hidden = !showCarabiner;
    if (designsRow) {
      designsRow.classList.toggle("is-single-design", !(showLanyard && showCarabiner));
    }

    syncSelectWithStock(selectLanyard, "lanyard", lanyardStockHint, pkgVal);
    syncSelectWithStock(selectCarabiner, "carabiner", carabinerStockHint, pkgVal);

    const availableNow = getAvailableForSelection(pkgVal, selectLanyard?.value, selectCarabiner?.value);
    const effectiveMaxQty = stockState.isSynced ? Math.min(MAX_ORDER_QTY, availableNow) : MAX_ORDER_QTY;
    const isSelectionSoldOut = stockState.isSynced && (effectiveMaxQty <= 0 || Boolean(selectedRadio?.disabled));

    const rawQty = Number(qtyInput?.value) || 1;
    const safeMax = Math.max(1, effectiveMaxQty);
    const qty = Math.max(1, Math.min(safeMax, Math.floor(rawQty)));
    if (qtyInput) {
      qtyInput.max = String(safeMax);
      qtyInput.disabled = isSelectionSoldOut;
      if (rawQty > safeMax || rawQty < 1) {
        qtyInput.value = String(qty);
      }
    }
    if (qtyMinus) qtyMinus.disabled = isSelectionSoldOut || qty <= 1;
    if (qtyPlus) qtyPlus.disabled = isSelectionSoldOut || qty >= safeMax;

    const poClosed = isPoClosedByAdmin();
    if (qtyLabelEl) {
      qtyLabelEl.innerHTML = poClosed
        ? 'Jumlah Pesanan (PO Ditutup) <span class="req">*</span>'
        : isSelectionSoldOut
          ? 'Jumlah Pesanan (Tidak Tersedia) <span class="req">*</span>'
          : `Jumlah Pesanan (Maks. ${safeMax}) <span class="req">*</span>`;
    }
    if (qtyHintEl) {
      if (poClosed) {
        qtyHintEl.textContent = "Pre-Order saat ini sedang ditutup oleh Admin Clipsi.";
      } else if (isSelectionSoldOut) {
        qtyHintEl.textContent = "Pilihan paket & desain ini tidak tersedia saat ini. Silakan pilih varian lain yang tersedia.";
      } else if (stockState.isSynced && availableNow < MAX_ORDER_QTY) {
        qtyHintEl.textContent = `Sisa stok real-time untuk pilihan ini tinggal ${availableNow} pcs.`;
      } else {
        qtyHintEl.textContent = `Batas maksimal ${MAX_ORDER_QTY} item per pesanan (lebih dari ${MAX_ORDER_QTY}, hubungi Admin Clipsi).`;
      }
    }

    if (submitBtn) {
      submitBtn.disabled = poClosed || isSelectionSoldOut;
    }
    if (submitText) {
      submitText.textContent = poClosed
        ? "Pre-Order Ditutup"
        : isSelectionSoldOut
          ? "Varian Tidak Tersedia"
          : "Kirim Pesanan";
    }

    const { unitPrice } = getPackageMeta(pkgVal);
    const fullTotal = unitPrice * qty;
    const isDp = String(paymentScheme?.value || "").toLowerCase().includes("dp");
    const payNow = isDp ? Math.ceil(fullTotal * 0.5) : fullTotal;

    if (totalLabel) {
      totalLabel.textContent = isDp
        ? `Nominal DP 50% (${qty} item)`
        : `Total Pembayaran (${qty} item)`;
    }
    if (totalAmount) {
      totalAmount.textContent = formatRupiah(payNow);
    }
    if (totalSub) {
      if (isDp) {
        totalSub.hidden = false;
        totalSub.textContent = `Total harga pesanan: ${formatRupiah(fullTotal)} (Sisa ${formatRupiah(fullTotal - payNow)} saat COD)`;
      } else {
        totalSub.hidden = true;
      }
    }
  };

  pkgRadios.forEach((radio) => radio.addEventListener("change", updateFormState));
  selectLanyard?.addEventListener("change", updateFormState);
  selectCarabiner?.addEventListener("change", updateFormState);
  paymentScheme?.addEventListener("change", updateFormState);

  // Tombol pintasan "Pindah ke Bundling" saat user memilih Carabiner Saja dan ada varian khusus bundling
  switchToBundleBtn?.addEventListener("click", () => {
    const bundleRadio = pkgRadios.find((r) => r.value === "bundling");
    if (!bundleRadio || bundleRadio.disabled) return;
    bundleRadio.checked = true;
    const targetCar = switchToBundleBtn.dataset.targetCarabiner || "";
    updateFormState();
    if (targetCar && selectCarabiner) {
      const opt = Array.from(selectCarabiner.options).find((o) => o.value === targetCar && !o.disabled);
      if (opt) {
        selectCarabiner.value = targetCar;
        updateFormState();
      }
    }
  });
  qtyInput?.addEventListener("input", updateFormState);
  qtyInput?.addEventListener("change", () => {
    const selectedRadio = pkgRadios.find((r) => r.checked) || pkgRadios[0];
    const pkgVal = selectedRadio ? selectedRadio.value : "bundling";
    const maxAllowed = Math.max(
      1,
      Math.min(MAX_ORDER_QTY, getAvailableForSelection(pkgVal, selectLanyard?.value, selectCarabiner?.value))
    );
    const val = Math.max(1, Math.min(maxAllowed, Math.floor(Number(qtyInput.value) || 1)));
    qtyInput.value = String(val);
    updateFormState();
  });

  qtyMinus?.addEventListener("click", () => {
    const cur = Number(qtyInput?.value) || 1;
    if (qtyInput && cur > 1) {
      qtyInput.value = String(cur - 1);
      updateFormState();
    }
  });

  qtyPlus?.addEventListener("click", () => {
    const cur = Number(qtyInput?.value) || 1;
    const selectedRadio = pkgRadios.find((r) => r.checked) || pkgRadios[0];
    const pkgVal = selectedRadio ? selectedRadio.value : "bundling";
    const maxAllowed = Math.min(
      MAX_ORDER_QTY,
      getAvailableForSelection(pkgVal, selectLanyard?.value, selectCarabiner?.value)
    );
    if (qtyInput && cur < maxAllowed) {
      qtyInput.value = String(cur + 1);
      updateFormState();
    }
  });

  // Fungsi berpindah tab modal (Buat Pesanan vs Cek Riwayat Pesanan)
  const switchModalTab = (mode = "order") => {
    const isHistory = mode === "history";
    tabBtnOrder?.classList.toggle("is-active", !isHistory);
    tabBtnOrder?.setAttribute("aria-selected", String(!isHistory));
    tabBtnHistory?.classList.toggle("is-active", isHistory);
    tabBtnHistory?.setAttribute("aria-selected", String(isHistory));

    if (isHistory) {
      if (modalTitle) modalTitle.textContent = "Cek Riwayat Pembelian";
      if (modalTabsWrap) modalTabsWrap.hidden = false;
      form.hidden = true;
      successView.hidden = true;
      if (historyView) {
        historyView.hidden = false;
        historyView.scrollTop = 0;
      }
      setTimeout(() => historyPhoneInput?.focus(), 60);
    } else {
      if (historyView) historyView.hidden = true;
      if (currentOrder && !successView.hidden) {
        if (modalTitle) modalTitle.textContent = "Ringkasan Pesanan & Pembayaran";
      } else {
        if (modalTitle) modalTitle.textContent = "Formulir Pemesanan Clipsi";
        if (modalTabsWrap) modalTabsWrap.hidden = false;
        form.hidden = false;
        form.scrollTop = 0;
        successView.hidden = true;
        updatePendingReminders();
      }
    }
  };

  tabBtnOrder?.addEventListener("click", () => switchModalTab("order"));
  tabBtnHistory?.addEventListener("click", () => switchModalTab("history"));

  // Fungsi buka & tutup modal
  const openOrderModal = ({ pkg = null, design = null, mode = "order" } = {}) => {
    if (errorBox) errorBox.hidden = true;

    if (mode === "history") {
      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (pendingOrderToast) pendingOrderToast.hidden = true;
      switchModalTab("history");
      return;
    }

    if (modalTitle) modalTitle.textContent = "Formulir Pemesanan Clipsi";
    if (modalTabsWrap) modalTabsWrap.hidden = false;
    if (historyView) historyView.hidden = true;
    form.hidden = false;
    form.scrollTop = 0;
    successView.hidden = true;
    tabBtnOrder?.classList.add("is-active");
    tabBtnOrder?.setAttribute("aria-selected", "true");
    tabBtnHistory?.classList.remove("is-active");
    tabBtnHistory?.setAttribute("aria-selected", "false");

    // Selalu reset pilihan paket ke Paket Bundling 2-in-1 bila tombol tidak menentukan paket spesifik (atau cari yang masih ada stok)
    renderStockUI();
    const targetPkg = pkg || "bundling";
    const targetRadio = pkgRadios.find((r) => r.value === targetPkg && !r.disabled)
      || pkgRadios.find((r) => !r.disabled)
      || pkgRadios[0];
    if (targetRadio) targetRadio.checked = true;

    if (design) {
      const designOptionVal = design === "heritage" ? "#02 Heritage" : "#01 Topographic";
      if (selectLanyard) {
        const lanOpt = Array.from(selectLanyard.options).find((o) => o.value === designOptionVal);
        if (lanOpt && !lanOpt.disabled) selectLanyard.value = designOptionVal;
      }
      if (selectCarabiner) {
        const carOpt = Array.from(selectCarabiner.options).find((o) => o.value === designOptionVal);
        if (carOpt && !carOpt.disabled) selectCarabiner.value = designOptionVal;
      }
    }

    updateFormState();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    updatePendingReminders();

    // Refresh stok real-time dari Google Sheets di background (pakai TTL 15 dtk agar instan saat baru dimuat)
    fetchLiveStock({ force: false });

    setTimeout(() => {
      nameInput?.focus();
    }, 80);
  };

  const closeOrderModal = () => {
    // Jika modal ditutup manual saat di Step 2 (belum upload bukti), simpan pesanan di localStorage agar tidak hilang
    if (!isProofVerified && currentOrder) {
      savePendingOrder(currentOrder, { autoReopen: false });
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    updatePendingReminders();
  };

  // Tangkap klik pada semua tombol Pre-Order (.js-wa-order kecuali yang khusus chat WA, dan .js-gdrive-form)
  document.querySelectorAll(".js-wa-order, .js-gdrive-form").forEach((btn) => {
    if (btn.getAttribute("data-wa-only") === "true") return;
    btn.addEventListener("click", (event) => {
      if (CONFIG.orderMode !== "web") return;
      event.preventDefault();
      const rawPkg = btn.getAttribute("data-order-pkg") || null;
      const pkg = btn.dataset.bundleRedirect === "true" ? "bundling" : rawPkg;
      const design = btn.getAttribute("data-order-design") || null;
      openOrderModal({ pkg, design, mode: "order" });
    });
  });

  // Tangkap klik pada tombol pintasan "Cek Riwayat Pesanan" di halaman utama
  document.querySelectorAll(".js-open-history").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      openOrderModal({ mode: "history" });
    });
  });

  modal.querySelectorAll("[data-close-order-modal]").forEach((el) => {
    el.addEventListener("click", closeOrderModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeOrderModal();
    }
  });

  // Reset state Step 2 (Validasi Bukti Pembayaran) setiap kali pesanan baru dibuat
  const resetStep2ProofState = () => {
    isProofVerified = false;
    uploadedProofDataUrl = "";
    uploadedProofName = "";
    if (proofSenderInput) proofSenderInput.value = "";
    if (proofFileInput) proofFileInput.value = "";
    if (proofFileName) proofFileName.textContent = "Pilih foto bukti bayar (JPG / PNG)";
    proofUploadZone?.classList.remove("has-file");
    if (proofPreviewWrap) proofPreviewWrap.hidden = true;
    if (proofPreviewImg) proofPreviewImg.removeAttribute("src");
    if (proofErrorBox) proofErrorBox.hidden = true;
    proofBox?.classList.remove("is-verified");
    if (proofStatusTag) proofStatusTag.textContent = "Wajib Validasi";
    if (verifyProofBtn) verifyProofBtn.disabled = false;
    if (verifyBtnText) verifyBtnText.textContent = "Verifikasi & Kirim Bukti Pembayaran";

    // Tampilkan tombol Back dan kunci ketiga tombol bawah sampai pembayaran selesai diverifikasi
    if (step2BackWrap) step2BackWrap.hidden = false;
    if (footerLockHint) footerLockHint.hidden = false;
    if (orderAgainBtn) orderAgainBtn.disabled = true;
    if (downloadPdfBtn) downloadPdfBtn.disabled = true;
    if (finishOrderBtn) finishOrderBtn.disabled = true;

    statusBanner?.classList.remove("is-verified");
    if (statusIcon) statusIcon.textContent = "!";
    if (statusHeading) statusHeading.textContent = "Pesanan Berhasil Dicatat!";
    if (statusPill) {
      statusPill.textContent = "Status: Menunggu Pembayaran";
      statusPill.classList.remove("is-paid");
    }
    if (confirmNotice) {
      confirmNotice.innerHTML =
        "Silakan selesaikan pembayaran via QRIS / Rekening di bawah ini, lalu <strong>unggah bukti pembayaran</strong> untuk memvalidasi pesanan Anda.";
    }
  };

  // Menampilkan Step 2 (Ringkasan + QRIS Dinamis + Upload Bukti Bayar) dari objek pesanan baru maupun pulihan
  const openStep2WithOrder = (order, { autoOpenModal = true } = {}) => {
    if (!order) return;
    currentOrder = { ...order };
    resetStep2ProofState();

    const payNow = Number(currentOrder.payNowAmount) || parseRupiah(currentOrder.amountToPayNow || currentOrder.totalPrice);
    const isDp = Boolean(currentOrder.isDp) || String(currentOrder.paymentScheme || "").toLowerCase().includes("dp");

    if (summaryOrderId) summaryOrderId.textContent = currentOrder.orderId || "#CLIPSI-0000";
    if (summaryCustomer) summaryCustomer.textContent = currentOrder.customerName || "-";
    if (summaryPhone) summaryPhone.textContent = currentOrder.customerPhone || "-";
    if (summaryItems) {
      summaryItems.textContent =
        currentOrder.itemSummary ||
        `${currentOrder.quantity || 1}x ${currentOrder.packageType || "Paket Clipsi"}`;
    }
    if (summaryPickup) summaryPickup.textContent = currentOrder.pickupMethod || "-";
    if (summaryPayLabel) {
      summaryPayLabel.textContent = isDp ? "Nominal Transfer (DP 50%)" : "Total Nominal Transfer";
    }
    if (summaryTotalPay) {
      summaryTotalPay.textContent = currentOrder.paymentDisplay || currentOrder.amountToPayNow || currentOrder.totalPrice || "-";
    }

    // Generate Kode QRIS Dinamis sesuai nominal tepat (payNow) agar otomatis terisi saat di-scan
    if (window.ClipsiQris && CONFIG.payment?.qrisStaticPayload && qrisImg && payNow > 0) {
      try {
        const dynamicQris = window.ClipsiQris.renderDynamicQrisCard({
          staticPayload: CONFIG.payment.qrisStaticPayload,
          amountRupiah: payNow,
          amountFormatted: formatRupiah(payNow),
          merchantName: CONFIG.payment.qrisMerchantName || "DINTA - MERCANT, JATIASIH",
          nmid: CONFIG.payment.qrisNmid || "ID1026535844066",
          orderId: currentOrder.orderId
        });
        if (dynamicQris?.dataUrl) {
          qrisImg.hidden = false;
          if (qrisFallback) qrisFallback.hidden = true;
          qrisImg.src = dynamicQris.dataUrl;
          qrisImg.alt = `QRIS Clipsi nominal ${formatRupiah(payNow)}`;
          if (qrisDownloadLink) {
            const cleanCode = String(currentOrder.orderId || "CLIPSI").replace(/[^a-zA-Z0-9_-]/g, "");
            qrisDownloadLink.href = dynamicQris.dataUrl;
            qrisDownloadLink.download = `QRIS-${cleanCode}.png`;
          }
        }
      } catch (err) {
        console.warn("Gagal render QRIS dinamis, menggunakan fallback statis:", err);
      }
    }

    if (modalTitle) modalTitle.textContent = "Ringkasan Pesanan & Pembayaran";
    if (modalTabsWrap) modalTabsWrap.hidden = true;
    form.hidden = true;
    if (historyView) historyView.hidden = true;
    successView.hidden = false;
    successView.scrollTop = 0;

    if (autoOpenModal) {
      modal.hidden = false;
      document.body.classList.add("modal-open");
    }
    savePendingOrder(currentOrder, { autoReopen: true });
  };

  // Aksi Tombol Back di Step 2: Kembali ke penentuan produk & hapus ringkasan pesanan yang belum dibayar
  backToFormBtn?.addEventListener("click", () => {
    currentOrder = null;
    clearPendingOrder({ removeFromHistory: true });
    resetStep2ProofState();
    successView.hidden = true;
    switchModalTab("order");
  });

  // Handler saat customer memilih file gambar bukti pembayaran
  proofFileInput?.addEventListener("change", () => {
    if (proofErrorBox) proofErrorBox.hidden = true;
    const file = proofFileInput.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      if (proofErrorBox) {
        proofErrorBox.textContent = "Mohon pilih file berupa gambar/foto (JPG, PNG, atau WEBP).";
        proofErrorBox.hidden = false;
      }
      proofFileInput.value = "";
      return;
    }

    uploadedProofName = file.name;
    if (proofFileName) proofFileName.textContent = file.name;
    proofUploadZone?.classList.add("has-file");

    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = String(reader.result || "");
      // Kompres ringan agar upload ke Google Drive & preview tetap cepat dan tulisan bukti transfer tetap jelas
      const img = new Image();
      img.onload = () => {
        const maxDim = 1080;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          uploadedProofDataUrl = c.toDataURL("image/jpeg", 0.8);
        } else {
          uploadedProofDataUrl = rawDataUrl;
        }
        if (proofPreviewImg) proofPreviewImg.src = uploadedProofDataUrl;
        if (proofPreviewTitle) proofPreviewTitle.textContent = file.name;
        if (proofPreviewSub) {
          proofPreviewSub.textContent = isProofVerified
            ? "Bukti pembayaran sudah tervalidasi."
            : "Klik tombol Verifikasi & Kirim Bukti Pembayaran di bawah untuk mengonfirmasi.";
        }
        if (proofPreviewWrap) proofPreviewWrap.hidden = false;
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });

  // Fungsi validasi bukti pembayaran & kirim data final ke Google Sheets Webhook
  const validateAndSubmitProof = async () => {
    if (proofErrorBox) proofErrorBox.hidden = true;

    const senderVal = String(proofSenderInput?.value || "").trim();
    if (senderVal.length < 2) {
      if (proofErrorBox) {
        proofErrorBox.textContent =
          "Mohon isi Nama Pengirim / Aplikasi Pembayaran terlebih dahulu (contoh: GoPay a.n. Budi).";
        proofErrorBox.hidden = false;
      }
      proofBox?.scrollIntoView({ behavior: "smooth", block: "center" });
      proofSenderInput?.focus();
      return false;
    }

    if (!uploadedProofDataUrl) {
      if (proofErrorBox) {
        proofErrorBox.textContent =
          "Mohon unggah screenshot / foto Bukti Pembayaran Anda terlebih dahulu sebelum melanjutkan.";
        proofErrorBox.hidden = false;
      }
      proofBox?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }

    if (isProofVerified) return true;

    if (verifyProofBtn) verifyProofBtn.disabled = true;
    if (verifyBtnText) verifyBtnText.textContent = "Memvalidasi & Mengirim...";

    if (currentOrder) {
      const proofFile = uploadedProofName || "bukti-bayar.jpg";
      const baseNote = currentOrder.rawNotes && currentOrder.rawNotes !== "-" ? `${currentOrder.rawNotes} | ` : "";
      const finalNotes = `${baseNote}[Bukti Bayar: ${senderVal} - ${proofFile}]`;
      const verifiedOrderSnapshot = {
        ...currentOrder,
        paymentSender: senderVal,
        proofFileName: proofFile,
        orderStatus: "Sudah Upload Bukti Pembayaran",
        notes: finalNotes
      };

      // Kirim data pesanan + foto bukti pembayaran terkompresi ke Google Apps Script (disimpan di Google Drive -> link tampil di SPS)
      const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();
      const isWebhookConfigured =
        webhookUrl.startsWith("https://script.google.com/") && !webhookUrl.includes("ISI_URL_APPS_SCRIPT");

      if (isWebhookConfigured) {
        const commaIdx = uploadedProofDataUrl.indexOf(",");
        const proofBase64 = commaIdx >= 0 ? uploadedProofDataUrl.slice(commaIdx + 1) : "";
        const mimeMatch = uploadedProofDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,/);
        const proofMimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";

        const sheetPayload = {
          ...verifiedOrderSnapshot,
          proofImageBase64: proofBase64,
          proofMimeType
        };

        const MAX_ATTEMPTS = 3;
        const RETRY_DELAYS_MS = [2500, 3500];
        let isWebhookSaved = false;
        let outOfStockMessage = "";

        for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
          if (attempt > 1 && verifyBtnText) {
            verifyBtnText.textContent = `Server sibuk, mencoba ulang (${attempt}/${MAX_ATTEMPTS})...`;
          }

          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 25000);
          try {
            const res = await fetch(webhookUrl, {
              method: "POST",
              headers: {
                "Content-Type": "text/plain;charset=utf-8"
              },
              body: JSON.stringify(sheetPayload),
              redirect: "follow",
              cache: "no-store",
              signal: controller.signal
            });

            if (res.ok) {
              const resText = await res.text();
              let resJson = null;
              try {
                resJson = JSON.parse(resText);
              } catch {
                resJson = null;
              }
              if (resJson && (resJson.code === "OUT_OF_STOCK" || resJson.status === "out_of_stock")) {
                if (resJson.stock) applyStockPayload(resJson.stock);
                outOfStockMessage =
                  resJson.message || "Maaf, stok varian yang Anda pilih baru saja habis.";
                break;
              }
              if (resJson && (resJson.ok === true || resJson.status === "success")) {
                isWebhookSaved = true;
                if (resJson.stock) {
                  applyStockPayload(resJson.stock);
                } else if (stockState.isSynced) {
                  const q = Math.max(1, Math.floor(Number(currentOrder.quantity) || 1));
                  const lKey = resolveSkuKey("lanyard", currentOrder.lanyardDesign);
                  const cKey = resolveSkuKey("carabiner", currentOrder.carabinerDesign);
                  if (lKey) stockState.remaining[lKey] = Math.max(0, getRemainingStock(lKey) - q);
                  if (cKey) stockState.remaining[cKey] = Math.max(0, getRemainingStock(cKey) - q);
                  renderStockUI();
                }
                break;
              }
            }
          } catch (err) {
            console.warn(`Percobaan kirim bukti ke-${attempt} gagal:`, err);
          } finally {
            clearTimeout(timer);
          }

          if (attempt < MAX_ATTEMPTS) {
            const waitMs = RETRY_DELAYS_MS[attempt - 1] || 3000;
            await new Promise((resolve) => setTimeout(resolve, waitMs));
          }
        }

        if (outOfStockMessage) {
          if (verifyProofBtn) verifyProofBtn.disabled = false;
          if (verifyBtnText) verifyBtnText.textContent = "Verifikasi & Kirim Bukti Pembayaran";
          if (proofErrorBox) {
            proofErrorBox.textContent = `${outOfStockMessage} Bila Anda sudah terlanjur transfer, silakan hubungi Admin Clipsi via WhatsApp untuk tukar varian atau refund penuh.`;
            proofErrorBox.hidden = false;
          }
          proofBox?.scrollIntoView({ behavior: "smooth", block: "center" });
          return false;
        }

        if (!isWebhookSaved) {
          if (verifyProofBtn) verifyProofBtn.disabled = false;
          if (verifyBtnText) verifyBtnText.textContent = "Coba Kirim Ulang Bukti Pembayaran";
          if (proofErrorBox) {
            proofErrorBox.textContent =
              "Server sedang sibuk, silakan klik coba kirim ulang dalam beberapa detik. Data pesanan Anda tetap tersimpan aman.";
            proofErrorBox.hidden = false;
          }
          proofBox?.scrollIntoView({ behavior: "smooth", block: "center" });
          return false;
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }

      // Baru tandai terverifikasi, perbarui riwayat lokal & hapus status pending setelah server mengonfirmasi berhasil
      currentOrder.paymentSender = verifiedOrderSnapshot.paymentSender;
      currentOrder.proofFileName = verifiedOrderSnapshot.proofFileName;
      currentOrder.orderStatus = verifiedOrderSnapshot.orderStatus;
      currentOrder.notes = verifiedOrderSnapshot.notes;
      upsertHistoryOrder(currentOrder);
      clearPendingOrder({ removeFromHistory: false });
    }

    isProofVerified = true;
    if (verifyProofBtn) verifyProofBtn.disabled = false;
    if (verifyBtnText) verifyBtnText.textContent = "Bukti Pembayaran Tervalidasi ✓";

    // Sembunyikan tombol Back (karena order sudah sah masuk) dan aktifkan ketiga tombol bawah
    if (step2BackWrap) step2BackWrap.hidden = true;
    if (footerLockHint) footerLockHint.hidden = true;
    if (orderAgainBtn) orderAgainBtn.disabled = false;
    if (downloadPdfBtn) downloadPdfBtn.disabled = false;
    if (finishOrderBtn) finishOrderBtn.disabled = false;

    statusBanner?.classList.add("is-verified");
    if (statusIcon) statusIcon.textContent = "✓";
    if (statusHeading) statusHeading.textContent = "Pembayaran Berhasil Dikonfirmasi!";
    if (statusPill) {
      statusPill.textContent = "Sudah Upload Bukti Pembayaran";
      statusPill.classList.add("is-paid");
    }
    if (confirmNotice) {
      const win = CONFIG.payment?.confirmationWindow || "1x24 jam";
      confirmNotice.innerHTML = `Bukti pembayaran telah diterima! Admin Clipsi akan mengonfirmasi pesanan ke WhatsApp Anda dalam <strong>${win}</strong>.`;
    }

    proofBox?.classList.add("is-verified");
    if (proofStatusTag) proofStatusTag.textContent = "Tervalidasi ✓";
    if (proofPreviewTitle) proofPreviewTitle.textContent = "Bukti Pembayaran Terlampir ✓";
    if (proofPreviewSub) {
      proofPreviewSub.textContent = `Pengirim: ${senderVal} (${uploadedProofName})`;
    }

    return true;
  };

  verifyProofBtn?.addEventListener("click", async () => {
    await validateAndSubmitProof();
  });

  finishOrderBtn?.addEventListener("click", () => {
    if (!isProofVerified) return;
    closeOrderModal();
  });

  downloadPdfBtn?.addEventListener("click", async () => {
    if (!isProofVerified || !currentOrder) return;
    await generateAndDownloadOrderPdf(currentOrder, uploadedProofDataUrl);
  });

  orderAgainBtn?.addEventListener("click", () => {
    if (!isProofVerified) return;
    currentOrder = null;
    form.reset();
    resetStep2ProofState();
    renderStockUI();
    updateFormState();
    fetchLiveStock({ force: true });
    if (modalTitle) modalTitle.textContent = "Formulir Pemesanan Clipsi";
    if (modalTabsWrap) modalTabsWrap.hidden = false;
    successView.hidden = true;
    form.hidden = false;
  });

  // Fitur Cek Riwayat Pembelian Customer berdasarkan Nomor WhatsApp (Google Sheets + LocalStorage)
  const normalizeIndoPhone = (val) => {
    let d = String(val || "").replace(/[^0-9]/g, "");
    if (d.startsWith("62")) d = "0" + d.slice(2);
    if (d.startsWith("8")) d = "0" + d;
    return d;
  };

  // Bersihkan teks "(Menunggu Verifikasi)" lama & standarkan label "Sudah Upload Bukti Pembayaran"
  const formatOrderStatusLabel = (rawStatus) => {
    const cleaned = String(rawStatus || "")
      .replace(/\s*\(Menunggu Verifikasi\)/gi, "")
      .trim();
    if (!cleaned || /^sudah upload bukti$/i.test(cleaned)) {
      return "Sudah Upload Bukti Pembayaran";
    }
    return cleaned;
  };

  // Pendaftaran PO Batch 2 tidak punya alur bukti bayar, jadi statusnya tidak boleh diubah ke label Batch 1
  const statusLabelFor = (item) =>
    isBatch2Order(item)
      ? String(item?.orderStatus || "").trim() || BATCH2_DEFAULT_STATUS
      : formatOrderStatusLabel(item?.orderStatus);

  const renderHistoryCards = (orders, queriedPhone) => {
    if (!historyResultsList) return;
    if (!orders.length) {
      historyResultsList.innerHTML = `
        <div class="order-history-empty">
          Belum ditemukan riwayat pesanan untuk nomor WhatsApp <strong>${escapeHtml(queriedPhone)}</strong>.<br />
          Pastikan nomor yang dimasukkan sama dengan nomor saat memesan.
        </div>
      `;
      return;
    }

    historyResultsList.innerHTML = orders
      .map((item, idx) => {
        const isBatch2 = isBatch2Order(item);
        const statusStr = isBatch2
          ? String(item.orderStatus || "").trim() || BATCH2_DEFAULT_STATUS
          : formatOrderStatusLabel(item.orderStatus);
        const isPendingPayment = !isBatch2 && /menunggu pembayaran/i.test(statusStr);
        const isDoneStatus = !isPendingPayment && /diterima|lunas|selesai|siap|sudah|terkirim/i.test(statusStr);
        const pillClass = isDoneStatus ? "order-status-pill is-paid" : "order-status-pill";
        const itemDesc =
          item.itemSummary ||
          `${item.quantity || 1}x ${item.packageType || "Paket Clipsi"} (Lanyard: ${item.lanyardDesign || "-"}, Carabiner: ${item.carabinerDesign || "-"})`;
        const totalText = item.paymentDisplay || item.amountToPayNow || item.totalPrice || "-";

        if (isBatch2) {
          return `
          <article class="order-history-card">
            <div class="order-history-card__head">
              <div>
                <strong class="order-history-card__code">${escapeHtml(item.orderId || "#CLIPSI-B2")}</strong>
                <span class="order-history-batch-tag">PO Batch 2</span>
                <span class="order-history-card__date">${escapeHtml(item.timestamp || "-")}</span>
              </div>
              <span class="${pillClass}">${escapeHtml(statusStr)}</span>
            </div>

            <dl class="order-receipt-list">
              <div>
                <dt>Nama Pemesan</dt>
                <dd>${escapeHtml(item.customerName || "-")}</dd>
              </div>
              <div>
                <dt>Pesanan</dt>
                <dd>${escapeHtml(itemDesc)}</dd>
              </div>
              <div>
                <dt>Pembayaran</dt>
                <dd>Menyusul (Admin akan menghubungi via WhatsApp)</dd>
              </div>
              <div>
                <dt>Pengambilan</dt>
                <dd>${escapeHtml(item.pickupMethod || "-")}</dd>
              </div>
            </dl>

            <div class="order-history-card__foot">
              <span class="order-history-card__total">Estimasi: ${escapeHtml(totalText)}</span>
              <span class="order-history-card__note">Belum perlu bayar</span>
            </div>
          </article>
        `;
        }

        const actionBtnHtml = isPendingPayment
          ? `
              <button type="button" class="btn btn--primary order-history-resume-btn js-history-resume" data-history-idx="${idx}">
                Lanjutkan Bayar &amp; Upload Bukti
              </button>
            `
          : `
              <button type="button" class="btn btn--pdf order-history-pdf-btn js-history-pdf" data-history-idx="${idx}">
                <svg class="btn-pdf__icon" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M6 6V3.5A1.5 1.5 0 0 1 7.5 2h5A1.5 1.5 0 0 1 14 3.5V6m-8 8H4.5A1.5 1.5 0 0 1 3 12.5v-4A2.5 2.5 0 0 1 5.5 6h9A2.5 2.5 0 0 1 17 8.5v4a1.5 1.5 0 0 1-1.5 1.5H14m-8-3h8v5.5A1.5 1.5 0 0 1 12.5 18h-5A1.5 1.5 0 0 1 6 16.5V11Z"
                    fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>Cetak Bukti PDF</span>
              </button>
            `;

        return `
          <article class="order-history-card">
            <div class="order-history-card__head">
              <div>
                <strong class="order-history-card__code">${escapeHtml(item.orderId || "#CLIPSI")}</strong>
                <span class="order-history-card__date">${escapeHtml(item.timestamp || "-")}</span>
              </div>
              <span class="${pillClass}">${escapeHtml(statusStr)}</span>
            </div>

            <dl class="order-receipt-list">
              <div>
                <dt>Nama Pemesan</dt>
                <dd>${escapeHtml(item.customerName || "-")}</dd>
              </div>
              <div>
                <dt>Pesanan</dt>
                <dd>${escapeHtml(itemDesc)}</dd>
              </div>
              <div>
                <dt>Skema Bayar</dt>
                <dd>${escapeHtml(item.paymentScheme || "-")}</dd>
              </div>
              <div>
                <dt>Pengambilan</dt>
                <dd>${escapeHtml(item.pickupMethod || "-")}</dd>
              </div>
            </dl>

            <div class="order-history-card__foot">
              <span class="order-history-card__total">Nominal: ${escapeHtml(totalText)}</span>
              ${actionBtnHtml}
            </div>
          </article>
        `;
      })
      .join("");

    historyResultsList.querySelectorAll(".js-history-pdf").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.getAttribute("data-history-idx"));
        const selectedOrder = orders[idx];
        if (!selectedOrder) return;
        selectedOrder.orderStatus = formatOrderStatusLabel(selectedOrder.orderStatus);
        await generateAndDownloadOrderPdf(selectedOrder, selectedOrder.proofDataUrl || "");
      });
    });

    historyResultsList.querySelectorAll(".js-history-resume").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-history-idx"));
        const selectedOrder = orders[idx];
        if (!selectedOrder) return;
        openStep2WithOrder(selectedOrder, { autoOpenModal: true });
      });
    });
  };

  const handleSearchHistory = async () => {
    if (historyErrorBox) historyErrorBox.hidden = true;
    const rawVal = String(historyPhoneInput?.value || "").trim();
    const normPhone = normalizeIndoPhone(rawVal);

    if (!/^08[1-9][0-9]{7,11}$/.test(normPhone)) {
      if (historyErrorBox) {
        historyErrorBox.textContent =
          "Mohon masukkan Nomor WhatsApp Indonesia yang valid diawali 08 atau 628 (contoh: 081234567890).";
        historyErrorBox.hidden = false;
      }
      historyPhoneInput?.focus();
      return;
    }

    if (searchHistoryBtn) searchHistoryBtn.disabled = true;
    if (historyBtnText) historyBtnText.textContent = "Mencari...";

    // 1. Ambil riwayat dari localStorage perangkat ini (termasuk pesanan yang sedang menunggu upload bukti bayar)
    let allSavedLocal = [];
    let localMatches = [];
    try {
      allSavedLocal = JSON.parse(localStorage.getItem(HISTORY_ORDERS_KEY) || "[]");
      localMatches = allSavedLocal.filter((o) => normalizeIndoPhone(o.customerPhone) === normPhone);
    } catch {
      localMatches = [];
    }

    const activePending = getPendingOrder();
    if (activePending && normalizeIndoPhone(activePending.customerPhone) === normPhone) {
      if (!localMatches.some((o) => o.orderId === activePending.orderId)) {
        localMatches.unshift(activePending);
      }
    }

    // 2. Ambil riwayat live dari Google Sheets (dengan cache-buster agar perubahan status di SPS langsung terbaca)
    let remoteMatches = [];
    const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();
    const isWebhookConfigured =
      webhookUrl.startsWith("https://script.google.com/") && !webhookUrl.includes("ISI_URL_APPS_SCRIPT");

    if (isWebhookConfigured) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        const res = await fetch(`${webhookUrl}?phone=${encodeURIComponent(normPhone)}&_t=${Date.now()}`, {
          method: "GET",
          cache: "no-store",
          signal: controller.signal
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.orders)) {
            remoteMatches = data.orders.map((r) => ({
              ...r,
              customerPhone: normPhone,
              orderStatus: statusLabelFor(r)
            }));
          }
        }
      } catch {
        // Fallback ke localMatches bila Apps Script belum di-update dengan doGet atau sedang sibuk
      } finally {
        clearTimeout(timer);
      }
    }

    // Gabungkan data (prioritaskan status terbaru dari Google Sheets seperti "Sudah Diterima Pembeli", dan sinkronkan ke localStorage)
    const mergedMap = new Map();
    localMatches.forEach((loc) => {
      const normalizedLoc = {
        ...loc,
        orderStatus: statusLabelFor(loc)
      };
      if (normalizedLoc.orderId) mergedMap.set(String(normalizedLoc.orderId).trim(), normalizedLoc);
    });

    remoteMatches.forEach((rem) => {
      const key = String(rem.orderId || `${rem.timestamp}-${rem.packageType}`).trim();
      const existingLoc = mergedMap.get(key);
      mergedMap.set(key, {
        ...(existingLoc || {}),
        ...rem,
        orderStatus: statusLabelFor(rem),
        proofDataUrl: existingLoc?.proofDataUrl || "",
        proofFileName: existingLoc?.proofFileName || "Tercatat di Sistem",
        paymentSender: existingLoc?.paymentSender || "Tercatat di Sistem"
      });
    });

    // Simpan balik pembaruan status dari SPS ke localStorage agar tetap sinkron
    try {
      if (allSavedLocal.length) {
        const updatedAll = allSavedLocal.map((item) => {
          const k = String(item.orderId || "").trim();
          if (k && mergedMap.has(k)) {
            return mergedMap.get(k);
          }
          return {
            ...item,
            orderStatus: statusLabelFor(item)
          };
        });
        localStorage.setItem("clipsi_orders_history", JSON.stringify(updatedAll.slice(0, 15)));
      }
    } catch {
      // Abaikan bila mode private
    }

    const finalOrders = Array.from(mergedMap.values());
    renderHistoryCards(finalOrders, normPhone);

    if (searchHistoryBtn) searchHistoryBtn.disabled = false;
    if (historyBtnText) historyBtnText.textContent = "Cari Pesanan";
  };

  searchHistoryBtn?.addEventListener("click", handleSearchHistory);
  historyPhoneInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSearchHistory();
    }
  });

  copyOrderIdBtn?.addEventListener("click", () => {
    const code = summaryOrderId?.textContent || "";
    navigator.clipboard?.writeText(code);
    const prev = copyOrderIdBtn.textContent;
    copyOrderIdBtn.textContent = "Kode Tersalin ✓";
    setTimeout(() => {
      copyOrderIdBtn.textContent = prev;
    }, 1600);
  });

  // Submit Step 1 -> Validasi Data Diri -> Buka Step 2 (Ringkasan & Pembayaran QRIS + Validasi Bukti Bayar)
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (errorBox) errorBox.hidden = true;

    const customerName = String(nameInput?.value || "").trim();
    const rawPhone = String(phoneInput?.value || "").trim();
    // Ambil digit saja, lalu normalisasi nomor HP/WA Indonesia (08... atau 628...)
    const digitsOnly = rawPhone.replace(/[^0-9]/g, "");
    const normalizedPhone = digitsOnly.startsWith("628") ? "0" + digitsOnly.slice(2) : digitsOnly;
    const isValidIndoWa = /^08[1-9][0-9]{7,11}$/.test(normalizedPhone);

    if (customerName.length < 2) {
      if (errorBox) {
        errorBox.textContent = "Mohon isi Nama Lengkap Anda terlebih dahulu.";
        errorBox.hidden = false;
      }
      nameInput?.focus();
      return;
    }

    if (!isValidIndoWa) {
      if (errorBox) {
        errorBox.textContent =
          "Mohon masukkan Nomor WhatsApp Indonesia yang valid diawali 08 atau 628 (10–14 digit, contoh: 081234567890).";
        errorBox.hidden = false;
      }
      phoneInput?.focus();
      return;
    }

    const cleanPhone = normalizedPhone;

    // Cek stok live terbaru dari Google Sheets sebelum menampilkan QRIS pembayaran
    if (STOCK_ENABLED) {
      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.textContent = "Mengecek stok live...";
      await fetchLiveStock({ force: true, timeoutMs: 6000 });
      if (submitBtn) submitBtn.disabled = false;
      if (submitText) submitText.textContent = "Kirim Pesanan";
    }

    const selectedRadio = pkgRadios.find((r) => r.checked) || pkgRadios[0];
    const pkgVal = selectedRadio ? selectedRadio.value : "bundling";
    const lanyardChoice =
      pkgVal === "bundling" || pkgVal === "lanyard" ? String(selectLanyard?.value || "#01 Topographic") : "-";
    const carabinerChoice =
      pkgVal === "bundling" || pkgVal === "carabiner" ? String(selectCarabiner?.value || "#01 Topographic") : "-";

    const rawSubmitQty = Number(qtyInput?.value) || 1;
    const qty = Math.max(1, Math.min(MAX_ORDER_QTY, Math.floor(rawSubmitQty)));

    if (STOCK_ENABLED && stockState.isSynced) {
      if (isPoClosedByAdmin()) {
        if (errorBox) {
          errorBox.textContent = "Maaf, Pre-Order Clipsi saat ini sedang ditutup oleh Admin.";
          errorBox.hidden = false;
        }
        renderStockUI();
        updateFormState();
        errorBox?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      const shortages = [];
      if (pkgVal === "bundling" || pkgVal === "lanyard") {
        const lanKey = resolveSkuKey("lanyard", lanyardChoice);
        if (isSkuClosedByAdmin(lanKey)) {
          if (errorBox) {
            errorBox.textContent = `Maaf, ${getSkuLabel(lanKey)} saat ini sedang ditutup oleh Admin. Silakan pilih varian lain.`;
            errorBox.hidden = false;
          }
          renderStockUI();
          updateFormState();
          errorBox?.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        const lanRem = getRemainingStock(lanKey);
        if (pkgVal === "lanyard" && isSkuBundleOnly(lanKey)) {
          if (errorBox) {
            errorBox.textContent = `${getSkuLabel(lanKey)} tersisa ${lanRem} pcs dan saat ini khusus pembelian Paket Bundling 2-in-1.`;
            errorBox.hidden = false;
          }
          renderStockUI();
          updateFormState();
          errorBox?.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        if (lanRem < qty) {
          shortages.push(`${getSkuLabel(lanKey)} (sisa ${lanRem} pcs)`);
        }
      }
      if (pkgVal === "bundling" || pkgVal === "carabiner") {
        const carKey = resolveSkuKey("carabiner", carabinerChoice);
        if (isSkuClosedByAdmin(carKey)) {
          if (errorBox) {
            errorBox.textContent = `Maaf, ${getSkuLabel(carKey)} saat ini sedang ditutup oleh Admin. Silakan pilih varian lain.`;
            errorBox.hidden = false;
          }
          renderStockUI();
          updateFormState();
          errorBox?.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        const carRem = getRemainingStock(carKey);
        if (pkgVal === "carabiner" && isSkuBundleOnly(carKey)) {
          if (errorBox) {
            errorBox.textContent = `${getSkuLabel(carKey)} tersisa ${carRem} pcs dan saat ini khusus pembelian Paket Bundling 2-in-1. Silakan pilih Paket Bundling atau varian Carabiner lain.`;
            errorBox.hidden = false;
          }
          renderStockUI();
          updateFormState();
          errorBox?.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        if (carRem < qty) {
          shortages.push(`${getSkuLabel(carKey)} (sisa ${carRem} pcs)`);
        }
      }

      if (shortages.length > 0) {
        if (errorBox) {
          errorBox.textContent = `Maaf, stok tidak mencukupi untuk ${shortages.join(" & ")}. Silakan kurangi jumlah atau pilih varian lain yang tersedia.`;
          errorBox.hidden = false;
        }
        renderStockUI();
        updateFormState();
        errorBox?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
    }

    if (rawSubmitQty < 1 || rawSubmitQty > MAX_ORDER_QTY) {
      if (errorBox) {
        errorBox.textContent = `Maksimal pembelian adalah ${MAX_ORDER_QTY} item per pesanan. Untuk pesanan lebih dari ${MAX_ORDER_QTY} item (Bulk Order), silakan hubungi Admin Clipsi.`;
        errorBox.hidden = false;
      }
      if (qtyInput) qtyInput.value = String(Math.max(1, Math.min(MAX_ORDER_QTY, Math.floor(rawSubmitQty))));
      updateFormState();
      qtyInput?.focus();
      return;
    }

    const { label: packageLabel, unitPrice } = getPackageMeta(pkgVal);
    const fullTotal = unitPrice * qty;
    const scheme = String(paymentScheme?.value || "Lunas (QRIS / Transfer)");
    const isDp = scheme.toLowerCase().includes("dp");
    const payNow = isDp ? Math.ceil(fullTotal * 0.5) : fullTotal;

    // Buat Kode Pesanan Unik (#CLIPSI-XXXX)
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const orderId = `#CLIPSI-${randomDigits}`;
    const timestamp = new Date().toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    let itemDesc = `${qty}x ${packageLabel}`;
    if (pkgVal === "bundling") {
      itemDesc += ` (Lanyard: ${lanyardChoice}, Carabiner: ${carabinerChoice})`;
    } else if (pkgVal === "lanyard") {
      itemDesc += ` (${lanyardChoice})`;
    } else {
      itemDesc += ` (${carabinerChoice})`;
    }

    const rawNotes = String(notesInput?.value || "-").trim() || "-";

    const newOrder = {
      timestamp,
      orderId,
      customerName,
      customerPhone: cleanPhone,
      packageType: packageLabel,
      lanyardDesign: lanyardChoice,
      carabinerDesign: carabinerChoice,
      itemSummary: itemDesc,
      quantity: qty,
      totalPrice: formatRupiah(fullTotal),
      amountToPayNow: formatRupiah(payNow),
      payNowAmount: payNow,
      isDp,
      paymentDisplay: isDp
        ? `${formatRupiah(payNow)} (Total: ${formatRupiah(fullTotal)})`
        : formatRupiah(fullTotal),
      paymentScheme: scheme,
      pickupMethod: String(pickupSelect?.value || "Ambil saat Acara Market Day (3 Desember 2026)"),
      rawNotes,
      notes: rawNotes,
      paymentSender: "-",
      proofFileName: "-",
      orderStatus: "Menunggu Pembayaran",
      savedAt: Date.now()
    };

    openStep2WithOrder(newOrder, { autoOpenModal: false });
  });

  // Tombol lanjutkan / batalkan pesanan menunggu pembayaran dari banner form & toast mengambang
  resumePendingFromFormBtn?.addEventListener("click", () => {
    const pending = getPendingOrder();
    if (pending) openStep2WithOrder(pending, { autoOpenModal: true });
  });

  discardPendingFromFormBtn?.addEventListener("click", () => {
    clearPendingOrder({ removeFromHistory: true });
  });

  resumePendingToastBtn?.addEventListener("click", () => {
    const pending = getPendingOrder();
    if (pending) openStep2WithOrder(pending, { autoOpenModal: true });
  });

  dismissPendingToastBtn?.addEventListener("click", () => {
    isToastDismissedInSession = true;
    if (pendingOrderToast) pendingOrderToast.hidden = true;
  });

  // Akses ringan untuk modul PO Batch 2: refresh pengaturan Admin & tutup modal Batch 1 dengan aman
  window.ClipsiAdminSync = {
    refresh: (opts = {}) => fetchLiveStock(opts),
    getSettings: () => ({ ...stockState.settings, isSynced: stockState.isSynced }),
    closeOrderModal: () => {
      if (!modal.hidden) closeOrderModal();
    }
  };

  loadCachedStock();
  renderStockUI();
  updateFormState();
  fetchLiveStock({ force: true });

  // Otomatis refresh stok & pengaturan admin saat pengguna kembali ke tab website (tanpa perlu F5 manual)
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      fetchLiveStock({ force: true });
    }
  });
  window.addEventListener("focus", () => {
    if (Date.now() - stockState.lastFetchedAt > 3000) {
      fetchLiveStock({ force: true });
    }
  });

  // Pulihkan otomatis layar QRIS & upload bukti jika browser HP reload saat pembeli pindah ke aplikasi M-Banking/E-Wallet
  const restoredPending = getPendingOrder();
  if (restoredPending) {
    const ageMs = Date.now() - (Number(restoredPending.savedAt) || 0);
    const isFreshAutoReopen = restoredPending.autoReopen === true && ageMs >= 0 && ageMs < 2 * 60 * 60 * 1000;
    if (isFreshAutoReopen) {
      openStep2WithOrder(restoredPending, { autoOpenModal: true });
    } else {
      updatePendingReminders();
    }
  }
}

/* ============================================================================
   PO BATCH 2 — PENDAFTARAN TANPA PEMBAYARAN
   - Berjalan berdampingan dengan PO Batch 1 (modal & data terpisah).
   - Dibuka/ditutup Admin lewat tab "Stok" (batch2_status = OPEN / CLOSED).
   - Data masuk ke tab "PO Batch 2" di Google Sheets (tidak mengurangi stok Batch 1).
   ============================================================================ */
const BATCH2_DEFAULT_STATUS = "Terdaftar PO Batch 2";
const BATCH2_ID_PREFIX = "#CLIPSI-B2-";

function escapeHtml(value) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, (ch) => map[ch]);
}

function isBatch2Order(item) {
  if (!item) return false;
  return (
    Number(item.batch) === 2 ||
    item.orderType === "batch2" ||
    String(item.orderId || "").toUpperCase().startsWith(BATCH2_ID_PREFIX)
  );
}

/**
 * 1b. Modal Pendaftaran PO Batch 2 (#batch2Modal)
 * Tombol pembuka ([data-batch2-entry]) hanya tampil bila Apps Script melaporkan batch2Open === true.
 */
function initBatch2Order() {
  if (CONFIG.orderMode !== "web") return;

  const modal = document.getElementById("batch2Modal");
  const form = document.getElementById("batch2Form");
  const successView = document.getElementById("batch2Success");
  if (!modal || !form || !successView) return;

  const MAX_QTY = Number(CONFIG.maxOrderQty) || 5;
  const HISTORY_ORDERS_KEY = "clipsi_orders_history";

  const pkgRadios = Array.from(form.querySelectorAll('input[name="b2PackageType"]'));
  const pkgOptions = Array.from(form.querySelectorAll(".order-pkg-option"));
  const designsRow = document.getElementById("b2DesignsRow");
  const fieldLanyard = document.getElementById("b2FieldLanyard");
  const fieldCarabiner = document.getElementById("b2FieldCarabiner");
  const selectLanyard = document.getElementById("b2LanyardDesign");
  const selectCarabiner = document.getElementById("b2CarabinerDesign");
  const qtyInput = document.getElementById("b2Qty");
  const qtyMinus = document.getElementById("b2QtyMinus");
  const qtyPlus = document.getElementById("b2QtyPlus");
  const pickupSelect = document.getElementById("b2Pickup");
  const nameInput = document.getElementById("b2Name");
  const phoneInput = document.getElementById("b2Phone");
  const notesInput = document.getElementById("b2Notes");
  const errorBox = document.getElementById("batch2FormError");
  const closedBanner = document.getElementById("batch2ClosedBanner");
  const totalLabel = document.getElementById("b2TotalLabel");
  const totalAmount = document.getElementById("b2TotalAmount");
  const submitBtn = document.getElementById("batch2SubmitBtn");
  const submitText = submitBtn?.querySelector(".js-b2-submit-text");

  const summaryId = document.getElementById("b2SummaryId");
  const summaryName = document.getElementById("b2SummaryName");
  const summaryPhone = document.getElementById("b2SummaryPhone");
  const summaryItems = document.getElementById("b2SummaryItems");
  const summaryPickup = document.getElementById("b2SummaryPickup");
  const summaryTotal = document.getElementById("b2SummaryTotal");
  const copyIdBtn = document.getElementById("b2CopyIdBtn");
  const againBtn = document.getElementById("b2AgainBtn");
  const finishBtn = document.getElementById("b2FinishBtn");

  const state = { open: false, closeDate: "", submitting: false };

  const parseRupiah = (str) => Number(String(str || "").replace(/[^0-9]/g, "")) || 0;
  const formatRupiah = (num) => "Rp " + Math.round(num).toLocaleString("id-ID");

  const getPackageMeta = (pkgValue) => {
    if (pkgValue === "lanyard") {
      return { label: "Lanyard Saja", unitPrice: parseRupiah(CONFIG.prices.lanyardOnly) || 20000 };
    }
    if (pkgValue === "carabiner") {
      return { label: "Carabiner Saja", unitPrice: parseRupiah(CONFIG.prices.carabinerOnly) || 15000 };
    }
    return {
      label: "Paket Bundling 2-in-1 (Lanyard + Carabiner)",
      unitPrice: parseRupiah(CONFIG.prices.bundling) || 30000
    };
  };

  const getAllowedPickups = () =>
    Array.from(pickupSelect?.options || [])
      .map((o) => o.value)
      .filter(Boolean);

  // Tanggal dari sel Google Sheets kadang terbaca sebagai objek Date: tampilkan sebagai "5 Desember 2026"
  const formatSheetDate = (raw) => {
    const str = String(raw || "").trim();
    if (!str) return "";
    if (/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+[A-Z][a-z]{2}\s+\d{1,2}\s+\d{4}/i.test(str) || /^\d{4}-\d{2}-\d{2}T/.test(str)) {
      const dt = new Date(str.replace(/\s*\([^)]*\)\s*$/, "").trim());
      if (!Number.isNaN(dt.getTime())) {
        return dt.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      }
    }
    return str;
  };

  const makeBatch2Id = () => {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 karakter tanpa 0/O/1/I agar mudah dibaca
    const bytes = new Uint8Array(6);
    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    }
    return BATCH2_ID_PREFIX + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  };

  const showError = (message, focusEl = null) => {
    if (errorBox) {
      errorBox.textContent = message;
      errorBox.hidden = false;
      errorBox.scrollIntoView?.({ behavior: "smooth", block: "center" });
    }
    focusEl?.focus();
  };

  const hideError = () => {
    if (errorBox) errorBox.hidden = true;
  };

  const getSelectedPkg = () => (pkgRadios.find((r) => r.checked) || pkgRadios[0])?.value || "bundling";

  const clampQty = (raw) => Math.max(1, Math.min(MAX_QTY, Math.floor(Number(raw) || 1)));

  const updateFormState = () => {
    const pkg = getSelectedPkg();
    pkgOptions.forEach((labelEl) => {
      labelEl.classList.toggle("is-selected", Boolean(labelEl.querySelector("input")?.checked));
    });

    const showLanyard = pkg === "bundling" || pkg === "lanyard";
    const showCarabiner = pkg === "bundling" || pkg === "carabiner";
    if (fieldLanyard) fieldLanyard.hidden = !showLanyard;
    if (fieldCarabiner) fieldCarabiner.hidden = !showCarabiner;
    designsRow?.classList.toggle("is-single-design", !(showLanyard && showCarabiner));

    const qty = clampQty(qtyInput?.value);
    if (qtyInput && String(qtyInput.value) !== "" && Number(qtyInput.value) !== qty) {
      qtyInput.value = String(qty);
    }
    if (qtyMinus) qtyMinus.disabled = qty <= 1;
    if (qtyPlus) qtyPlus.disabled = qty >= MAX_QTY;

    const { unitPrice } = getPackageMeta(pkg);
    if (totalLabel) totalLabel.textContent = `Estimasi Total (${qty} item)`;
    if (totalAmount) totalAmount.textContent = formatRupiah(unitPrice * qty);

    if (closedBanner) closedBanner.hidden = state.open;
    if (submitBtn) submitBtn.disabled = !state.open || state.submitting;
    if (submitText) {
      submitText.textContent = state.submitting
        ? "Mengirim pendaftaran..."
        : state.open
          ? "Daftar PO Batch 2"
          : "Pendaftaran Ditutup";
    }
  };

  const applySettings = (settings) => {
    state.open = Boolean(settings && settings.isSynced !== false && settings.batch2Open === true);
    state.closeDate = formatSheetDate(settings?.batch2CloseDate);

    document.querySelectorAll("[data-batch2-entry]").forEach((el) => {
      el.hidden = !state.open;
    });
    document.querySelectorAll("[data-batch2-hide-when-open]").forEach((el) => {
      el.hidden = state.open;
    });
    document.querySelectorAll("[data-batch2-close-date]").forEach((el) => {
      el.textContent = state.closeDate;
    });
    document.querySelectorAll("[data-batch2-close-wrap]").forEach((el) => {
      el.hidden = !state.closeDate;
    });
    updateFormState();
  };

  const resetToForm = () => {
    form.reset();
    if (qtyInput) qtyInput.value = "1";
    hideError();
    successView.hidden = true;
    form.hidden = false;
    form.scrollTop = 0;
    updateFormState();
  };

  const openModal = () => {
    window.ClipsiAdminSync?.closeOrderModal?.();
    if (!successView.hidden) resetToForm();
    hideError();
    updateFormState();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.ClipsiAdminSync?.refresh?.({ force: false });
    // Fokus ke Nama hanya bila pengguna belum mulai mengisi kolom lain (hindari "mencuri" fokus)
    setTimeout(() => {
      if (!modal.hidden && !form.contains(document.activeElement)) nameInput?.focus();
    }, 80);
  };

  const closeModal = () => {
    if (state.submitting) return; // Jangan tutup saat data masih dikirim agar status tidak membingungkan
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (!successView.hidden) resetToForm();
  };

  const saveToLocalHistory = (record) => {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_ORDERS_KEY) || "[]");
      const list = Array.isArray(saved) ? saved.filter((o) => o && o.orderId !== record.orderId) : [];
      list.unshift(record);
      localStorage.setItem(HISTORY_ORDERS_KEY, JSON.stringify(list.slice(0, 20)));
    } catch {
      // Abaikan bila mode private memblokir localStorage
    }
  };

  const showSuccess = (record) => {
    if (summaryId) summaryId.textContent = record.orderId;
    if (summaryName) summaryName.textContent = record.customerName;
    if (summaryPhone) summaryPhone.textContent = record.customerPhone;
    if (summaryItems) summaryItems.textContent = record.itemSummary;
    if (summaryPickup) summaryPickup.textContent = record.pickupMethod;
    if (summaryTotal) summaryTotal.textContent = record.totalPrice;
    form.hidden = true;
    successView.hidden = false;
    successView.scrollTop = 0;
  };

  // Kirim ke Google Apps Script. Kode pendaftaran yang sama dipakai ulang saat retry (server menolak duplikat).
  const sendToSheet = async (payload) => {
    const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();
    const isConfigured =
      webhookUrl.startsWith("https://script.google.com/") && !webhookUrl.includes("ISI_URL_APPS_SCRIPT");
    if (!isConfigured) {
      return { ok: false, message: "Sistem pendaftaran belum terhubung ke server. Silakan hubungi Admin Clipsi." };
    }

    const MAX_ATTEMPTS = 3;
    const RETRY_DELAYS_MS = [2000, 3000];
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      if (attempt > 1 && submitText) {
        submitText.textContent = `Server sibuk, mencoba ulang (${attempt}/${MAX_ATTEMPTS})...`;
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      try {
        const res = await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          redirect: "follow",
          cache: "no-store",
          signal: controller.signal
        });
        if (res.ok) {
          let json = null;
          try {
            json = JSON.parse(await res.text());
          } catch {
            json = null;
          }
          if (json && json.ok === true && Number(json.batch) === 2) {
            return { ok: true };
          }
          if (json && (json.code === "BATCH2_CLOSED" || json.code === "INVALID_INPUT")) {
            return { ok: false, code: json.code, message: json.message || "" };
          }
          if (json && json.ok === true) {
            // Apps Script lama (belum mendukung Batch 2) — jangan dianggap berhasil
            return {
              ok: false,
              message: "Server belum mendukung PO Batch 2. Silakan hubungi Admin Clipsi via WhatsApp."
            };
          }
        }
      } catch (err) {
        console.warn(`Percobaan kirim pendaftaran Batch 2 ke-${attempt} gagal:`, err);
      } finally {
        clearTimeout(timer);
      }
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt - 1] || 3000));
      }
    }
    return {
      ok: false,
      message: "Server sedang sibuk. Silakan klik Daftar PO Batch 2 lagi dalam beberapa detik."
    };
  };

  let pendingOrderId = "";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (state.submitting) return;
    hideError();

    if (!state.open) {
      showError("Maaf, pendaftaran PO Batch 2 sedang ditutup oleh Admin.");
      updateFormState();
      return;
    }

    const customerName = String(nameInput?.value || "").trim().replace(/\s+/g, " ");
    const digitsOnly = String(phoneInput?.value || "").replace(/[^0-9]/g, "");
    const normalizedPhone = digitsOnly.startsWith("628") ? "0" + digitsOnly.slice(2) : digitsOnly;
    const pickup = String(pickupSelect?.value || "");
    const rawQty = Number(qtyInput?.value);

    if (customerName.length < 2) {
      showError("Mohon isi Nama Lengkap Anda terlebih dahulu.", nameInput);
      return;
    }
    if (!/^08[1-9][0-9]{7,11}$/.test(normalizedPhone)) {
      showError(
        "Mohon masukkan Nomor WhatsApp Indonesia yang valid diawali 08 atau 628 (10–14 digit, contoh: 081234567890).",
        phoneInput
      );
      return;
    }
    if (!pickup || !getAllowedPickups().includes(pickup)) {
      showError("Mohon pilih lokasi pengambilan: Kampus SB, Kampus B, atau Kampus C.", pickupSelect);
      return;
    }
    if (!Number.isFinite(rawQty) || rawQty < 1 || rawQty > MAX_QTY || Math.floor(rawQty) !== rawQty) {
      if (qtyInput) qtyInput.value = String(clampQty(rawQty));
      updateFormState();
      showError(
        `Jumlah pesanan 1–${MAX_QTY} item per pendaftaran. Untuk lebih dari ${MAX_QTY} item, silakan hubungi Admin Clipsi.`,
        qtyInput
      );
      return;
    }

    const pkg = getSelectedPkg();
    const { label: packageLabel, unitPrice } = getPackageMeta(pkg);
    const lanyardChoice = pkg === "bundling" || pkg === "lanyard" ? String(selectLanyard?.value || "#01 Topographic") : "-";
    const carabinerChoice =
      pkg === "bundling" || pkg === "carabiner" ? String(selectCarabiner?.value || "#01 Topographic") : "-";

    let itemSummary = `${rawQty}x ${packageLabel}`;
    if (pkg === "bundling") {
      itemSummary += ` (Lanyard: ${lanyardChoice}, Carabiner: ${carabinerChoice})`;
    } else if (pkg === "lanyard") {
      itemSummary += ` (${lanyardChoice})`;
    } else {
      itemSummary += ` (${carabinerChoice})`;
    }

    // Pakai ulang kode yang sama bila pengiriman sebelumnya gagal di tengah jalan (mencegah baris ganda di Sheets)
    if (!pendingOrderId) pendingOrderId = makeBatch2Id();

    const record = {
      orderType: "batch2",
      batch: 2,
      timestamp: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
      orderId: pendingOrderId,
      customerName,
      customerPhone: normalizedPhone,
      packageType: packageLabel,
      lanyardDesign: lanyardChoice,
      carabinerDesign: carabinerChoice,
      itemSummary,
      quantity: rawQty,
      totalPrice: formatRupiah(unitPrice * rawQty),
      amountToPayNow: formatRupiah(unitPrice * rawQty),
      paymentScheme: "Bayar menyusul (dihubungi Admin)",
      pickupMethod: pickup,
      notes: String(notesInput?.value || "").trim() || "-",
      orderStatus: BATCH2_DEFAULT_STATUS,
      savedAt: Date.now()
    };

    state.submitting = true;
    updateFormState();
    const result = await sendToSheet(record);
    state.submitting = false;

    if (!result.ok) {
      if (result.code === "BATCH2_CLOSED") {
        applySettings({ isSynced: true, batch2Open: false, batch2CloseDate: state.closeDate });
        window.ClipsiAdminSync?.refresh?.({ force: true });
      }
      updateFormState();
      showError(result.message || "Pendaftaran gagal dikirim. Silakan coba lagi.");
      return;
    }

    pendingOrderId = "";
    saveToLocalHistory(record);
    updateFormState();
    showSuccess(record);
  });

  // Ubah isian form mana pun → kode pendaftaran baru (agar data berbeda tidak dianggap duplikat oleh server)
  form.addEventListener("input", () => {
    if (!state.submitting) pendingOrderId = "";
  });
  form.addEventListener("change", () => {
    if (!state.submitting) pendingOrderId = "";
  });

  pkgRadios.forEach((radio) => radio.addEventListener("change", updateFormState));
  qtyInput?.addEventListener("input", updateFormState);
  qtyInput?.addEventListener("change", () => {
    if (qtyInput) qtyInput.value = String(clampQty(qtyInput.value));
    updateFormState();
  });
  qtyMinus?.addEventListener("click", () => {
    if (qtyInput) qtyInput.value = String(clampQty(Number(qtyInput.value) - 1));
    pendingOrderId = "";
    updateFormState();
  });
  qtyPlus?.addEventListener("click", () => {
    if (qtyInput) qtyInput.value = String(clampQty(Number(qtyInput.value) + 1));
    pendingOrderId = "";
    updateFormState();
  });

  copyIdBtn?.addEventListener("click", () => {
    navigator.clipboard?.writeText(summaryId?.textContent || "").catch(() => { });
    const prev = copyIdBtn.textContent;
    copyIdBtn.textContent = "Kode Tersalin ✓";
    setTimeout(() => {
      copyIdBtn.textContent = prev;
    }, 1600);
  });

  againBtn?.addEventListener("click", resetToForm);
  finishBtn?.addEventListener("click", closeModal);

  document.querySelectorAll(".js-open-batch2").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      openModal();
    });
  });

  modal.querySelectorAll("[data-close-batch2-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Terima status Batch 2 dari sinkronisasi tab "Stok" (lihat publishAdminSettings di initDirectWebOrder)
  document.addEventListener("clipsi:admin-settings", (event) => applySettings(event.detail));
  applySettings(null);
}

/**
 * 1a-PDF. Generator Bukti Order PDF Berbasis Teks Asli (Tanpa Gambar / Tanpa Library Eksternal)
 * Menghasilkan file .pdf murni berisi teks vektor (bisa diblok, disalin, dan dicetak tajam)
 * menggunakan font standar PDF Helvetica & Helvetica-Bold ukuran A4.
 */
async function generateAndDownloadOrderPdf(order) {
  const safeOrder = order || {};

  // Bersihkan teks ke ASCII cetak aman untuk standar PDF WinAnsi Type1
  const cleanPdfText = (input) =>
    String(input ?? "-")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\u00B7/g, "|")
      .replace(/\u2713|\u2714/g, "[OK]")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "-";

  const escapePdfStr = (str) =>
    cleanPdfText(str)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");

  // Bungkus teks panjang (termasuk nama file panjang tanpa spasi) agar rapi di dalam margin kanan
  const wrapPdfLines = (text, maxChars = 54) => {
    const cleaned = cleanPdfText(text);
    const words = cleaned.split(" ");
    const lines = [];
    let current = "";

    const pushLongToken = (token) => {
      let rest = token;
      while (rest.length > maxChars) {
        lines.push(rest.slice(0, maxChars));
        rest = rest.slice(maxChars);
      }
      return rest;
    };

    words.forEach((word) => {
      if (!current) {
        current = word.length > maxChars ? pushLongToken(word) : word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += " " + word;
      } else {
        lines.push(current);
        current = word.length > maxChars ? pushLongToken(word) : word;
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : ["-"];
  };

  // Format tanggal jika datang dalam format ISO dari Google Sheets
  const formatTimestamp = (ts) => {
    const raw = String(ts || "").trim();
    if (!raw) return "-";
    if (/^\d{4}-\d{2}-\d{2}T/.test(raw)) {
      const parsed = new Date(raw);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed.toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
      }
    }
    return raw;
  };

  // Susun deskripsi varian desain secara rapi
  const designParts = [];
  if (safeOrder.lanyardDesign && safeOrder.lanyardDesign !== "-") {
    designParts.push(`Lanyard: ${safeOrder.lanyardDesign}`);
  }
  if (safeOrder.carabinerDesign && safeOrder.carabinerDesign !== "-") {
    designParts.push(`Carabiner: ${safeOrder.carabinerDesign}`);
  }
  const designSummary = designParts.length ? designParts.join(" | ") : "-";

  const cleanStatus = String(safeOrder.orderStatus || "Sudah Upload Bukti Pembayaran")
    .replace(/\s*\(Menunggu Verifikasi\)/gi, "")
    .trim() || "Sudah Upload Bukti Pembayaran";

  const nominalText =
    safeOrder.paymentDisplay ||
    (safeOrder.amountToPayNow && safeOrder.totalPrice && safeOrder.amountToPayNow !== safeOrder.totalPrice
      ? `${safeOrder.amountToPayNow} (Total: ${safeOrder.totalPrice})`
      : safeOrder.amountToPayNow || safeOrder.totalPrice || "-");

  const printedAt = new Date().toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short"
  });

  // Ukuran Kertas A4 dalam satuan point PDF (595.28 x 841.89 pt)
  const pageW = 595.28;
  const pageH = 841.89;
  const marginX = 52;
  const rightX = pageW - marginX;
  const labelX = marginX;
  const colonX = 196;
  const valueX = 208;

  const ops = [];
  const yPt = (fromTop) => (pageH - fromTop).toFixed(2);

  const addText = (text, x, fromTop, size = 10.5, bold = false, rgb = [0.133, 0.122, 0.11]) => {
    const fontKey = bold ? "/F2" : "/F1";
    ops.push(
      `BT ${fontKey} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x.toFixed(2)} ${yPt(fromTop)} Tm (${escapePdfStr(text)}) Tj ET`
    );
  };

  const addRule = (fromTop, width = 0.7, rgb = [0.84, 0.8, 0.75]) => {
    ops.push(
      `q ${width} w ${rgb[0]} ${rgb[1]} ${rgb[2]} RG ${marginX.toFixed(2)} ${yPt(fromTop)} m ${rightX.toFixed(2)} ${yPt(fromTop)} l S Q`
    );
  };

  // Palet Warna Teks (RGB 0..1)
  const colRed = [0.69, 0.11, 0.133];    // #b01c22
  const colInk = [0.133, 0.122, 0.11];   // #221f1c
  const colMuted = [0.384, 0.353, 0.322]; // #625a52
  const colGreen = [0.082, 0.502, 0.239]; // #15803d

  let y = 58;

  // 1. HEADER TEKS RESMI + LOGO BRAND CLIPSI (Lanyard + Carabiner di Sebelah Kiri Judul)
  const logoMeta = window.ClipsiQris?.logoPdf || null;
  let logoJpegBytes = null;
  if (logoMeta?.jpegBase64) {
    const bin = atob(logoMeta.jpegBase64);
    logoJpegBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) logoJpegBytes[i] = bin.charCodeAt(i);

    const drawLogoW = 24;
    const drawLogoH = Number((drawLogoW * (logoMeta.height / logoMeta.width)).toFixed(2));
    const logoBottomY = (pageH - 94).toFixed(2);
    ops.push(`q ${drawLogoW} 0 0 ${drawLogoH} ${marginX.toFixed(2)} ${logoBottomY} cm /ImLogo Do Q`);
  }

  const headerTextX = logoJpegBytes ? marginX + 34 : marginX;
  addText("CLIPSI STUDIO", headerTextX, y, 18, true, colRed);
  y += 18;
  addText("Bukti Riwayat Pembelian & Pre-Order Resmi - Telkom University Jakarta", headerTextX, y, 10, false, colInk);
  y += 15;
  addText(
    `Kelompok 5 (Minangkabau United) | Instagram: ${CONFIG.social.instagramHandle} | WA: ${CONFIG.whatsappDisplay}`,
    headerTextX,
    y,
    8.5,
    false,
    colMuted
  );
  y += 14;
  addRule(y, 1.6, colRed);

  // 2. RINGKASAN KODE PESANAN & STATUS
  y += 24;
  addText("KODE PESANAN", marginX, y, 8.5, true, colMuted);
  addText("STATUS PESANAN", 315, y, 8.5, true, colMuted);
  y += 19;
  addText(safeOrder.orderId || "#CLIPSI-0000", marginX, y, 16.5, true, colRed);
  const statusLines = wrapPdfLines(cleanStatus, 32);
  statusLines.forEach((line, idx) => {
    addText(line, 315, y - 2 + idx * 14, 11, true, colGreen);
  });
  y += Math.max(17, statusLines.length * 14 + 4);
  addText(`Waktu Transaksi : ${formatTimestamp(safeOrder.timestamp)}`, marginX, y, 9.5, false, colMuted);
  y += 14;
  addRule(y, 0.7);

  // Helper untuk mencetak baris key-value rapi
  const drawSectionTitle = (title) => {
    y += 20;
    addText(title, marginX, y, 10, true, colRed);
    y += 7;
    addRule(y, 0.5, [0.9, 0.87, 0.83]);
    y += 16;
  };

  const drawRow = (label, value, opts = {}) => {
    const { valueBold = false, valueColor = colInk, valueSize = 10 } = opts;
    const lines = wrapPdfLines(value, valueSize > 10.5 ? 46 : 56);
    addText(label, labelX, y, 9.8, false, colMuted);
    addText(":", colonX, y, 9.8, false, colMuted);
    lines.forEach((line, idx) => {
      addText(line, valueX, y + idx * 14, valueSize, valueBold, valueColor);
    });
    y += Math.max(18, lines.length * 14 + 5);
  };

  // 3. DETAIL PEMESAN & PRODUK
  drawSectionTitle("I. DETAIL PEMESAN & PESANAN");
  drawRow("Nama Pemesan", safeOrder.customerName || "-", { valueBold: true });
  drawRow("Nomor WhatsApp", safeOrder.customerPhone || "-");
  drawRow("Paket Produk", safeOrder.packageType || safeOrder.itemSummary || "-", { valueBold: true });
  drawRow("Varian Desain", designSummary);
  drawRow("Jumlah Pesanan", `${safeOrder.quantity || 1} item`);
  drawRow("Metode Pengambilan", safeOrder.pickupMethod || "-");
  drawRow("Catatan Pesanan", safeOrder.rawNotes || safeOrder.notes || "-");

  // 4. RINCIAN PEMBAYARAN (TEKS SAJA TANPA FOTO)
  drawSectionTitle("II. RINCIAN PEMBAYARAN");
  drawRow("Skema Pembayaran", safeOrder.paymentScheme || "-");
  drawRow("Total Harga Pesanan", safeOrder.totalPrice || "-");
  drawRow("Nominal Pembayaran", nominalText, { valueBold: true, valueColor: colRed, valueSize: 11 });
  drawRow("Pengirim / Metode", safeOrder.paymentSender || "-");
  drawRow("Nama File Bukti", safeOrder.proofFileName || "Tercatat di Sistem");
  drawRow("Status Saat Ini", cleanStatus, { valueBold: true, valueColor: colGreen });

  // 5. CATATAN PENGAMBILAN BARANG
  y += 6;
  addRule(y, 0.7);
  drawSectionTitle("III. INFORMASI & KETENTUAN PENGAMBILAN");
  const infoLines = [
    "1. Dokumen ini adalah bukti pemesanan resmi (format teks PDF) dari website Clipsi Studio.",
    `2. Harap tunjukkan Kode Pesanan di atas kepada Admin Clipsi saat pengambilan produk di ${CONFIG.codLocation}.`,
    "3. Perubahan status pesanan (seperti 'Sudah Diterima Pembeli') dapat dipantau melalui menu Cek Riwayat Pesanan menggunakan Nomor WhatsApp Anda.",
    `4. Garansi tukar baru berlaku bila ditemukan cacat cetak/produksi vendor (maksimal ${CONFIG.warrantyClaimWindow}).`
  ];

  infoLines.forEach((sentence) => {
    const wrapped = wrapPdfLines(sentence, 86);
    wrapped.forEach((line, idx) => {
      addText(line, marginX, y + idx * 13.5, 9, false, colMuted);
    });
    y += wrapped.length * 13.5 + 5;
  });

  // 6. FOOTER DOKUMEN
  const footerY = Math.max(y + 28, pageH - 54);
  addRule(footerY - 14, 0.6);
  addText(
    "Dokumen dibuat otomatis oleh sistem pemesanan website Clipsi Studio - Telkom University Jakarta.",
    marginX,
    footerY,
    8.5,
    false,
    colMuted
  );
  addText(`Dicetak pada: ${printedAt}`, marginX, footerY + 12, 8.5, false, colMuted);

  const pdfBytes = buildVectorTextPdf(
    ops.join("\n"),
    pageW,
    pageH,
    logoJpegBytes ? { bytes: logoJpegBytes, width: logoMeta.width, height: logoMeta.height } : null
  );
  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const cleanCode = String(safeOrder.orderId || "CLIPSI").replace(/[^a-zA-Z0-9_-]/g, "");
  const a = document.createElement("a");
  a.href = url;
  a.download = `Bukti-Order-${cleanCode}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

/**
 * Membungkus stream perintah teks & garis vektor (+ Logo Brand Opsional) ke dalam file PDF 1.4 standar (A4)
 */
function buildVectorTextPdf(contentStream, pageW = 595.28, pageH = 841.89, logoImg = null) {
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(contentStream);
  const chunks = [];
  const offsets = [0];
  let byteLength = 0;

  const pushStr = (str) => {
    const arr = encoder.encode(str);
    chunks.push(arr);
    byteLength += arr.length;
  };

  const pushBytes = (arr) => {
    chunks.push(arr);
    byteLength += arr.length;
  };

  pushStr("%PDF-1.4\n");

  // Object 1: Catalog
  offsets.push(byteLength);
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // Object 2: Pages
  offsets.push(byteLength);
  pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

  // Object 3: Page (A4 + Font Helvetica & Helvetica-Bold + XObject Logo Brand jika ada)
  const xobjPart = logoImg ? " /XObject << /ImLogo 7 0 R >>" : "";
  offsets.push(byteLength);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >>${xobjPart} >> /Contents 6 0 R >>\nendobj\n`
  );

  // Object 4: Font Regular (Helvetica)
  offsets.push(byteLength);
  pushStr("4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n");

  // Object 5: Font Bold (Helvetica-Bold)
  offsets.push(byteLength);
  pushStr("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n");

  // Object 6: Content Stream
  offsets.push(byteLength);
  pushStr(`6 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n`);
  pushBytes(streamBytes);
  pushStr("\nendstream\nendobj\n");

  // Object 7 (Opsional): Image XObject Logo Brand Clipsi
  const totalObjs = logoImg ? 7 : 6;
  if (logoImg) {
    offsets.push(byteLength);
    pushStr(
      `7 0 obj\n<< /Type /XObject /Subtype /Image /Width ${logoImg.width} /Height ${logoImg.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${logoImg.bytes.length} >>\nstream\n`
    );
    pushBytes(logoImg.bytes);
    pushStr("\nendstream\nendobj\n");
  }

  // Xref & Trailer
  const xrefOffset = byteLength;
  pushStr(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
  for (let i = 1; i <= totalObjs; i++) {
    const off = String(offsets[i]).padStart(10, "0");
    pushStr(`${off} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  const output = new Uint8Array(byteLength);
  let pos = 0;
  for (const chunk of chunks) {
    output.set(chunk, pos);
    pos += chunk.length;
  }
  return output;
}

/**
 * 1b. Indikator Garis Bawah Otomatis pada Navbar Saat Masuk ke Section (Scroll-Spy)
 */
function initNavbarActiveState() {
  const navbar = document.getElementById("navbar");
  const navLogo = navbar?.querySelector(".nav__logo");
  const navLinks = Array.from(document.querySelectorAll(".nav__links > .nav__item > .nav__link"));
  if (!navLinks.length) return;

  let expandedAtScrollY = null;

  const sectionToNavHref = {
    hero: "#paket",
    masalah: "#masalah",
    keunggulan: "#keunggulan",
    desain: "#desain",
    paket: "#paket",
    perbandingan: "#paket",
    "cara-pesan": "#cara-pesan",
    promo: "#cara-pesan",
    faq: "#faq"
  };

  const trackedSections = Array.from(document.querySelectorAll("main > section[id]")).filter((sec) =>
    Object.prototype.hasOwnProperty.call(sectionToNavHref, sec.id)
  );

  const setActiveHref = (activeHref) => {
    navLinks.forEach((link) => {
      const isMatch = Boolean(activeHref) && link.getAttribute("href") === activeHref;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const setPillExpanded = (expanded) => {
    if (!navbar) return;
    navbar.classList.toggle("is-pill-expanded", expanded);
    if (navLogo) {
      navLogo.setAttribute("aria-expanded", String(expanded));
    }
    expandedAtScrollY = expanded ? window.scrollY : null;
  };

  // Klik ikon/logo Clipsi saat di-scroll akan membuka/menutup pilihan menu Floating Pill
  if (navLogo && navbar) {
    navLogo.addEventListener("click", (event) => {
      if (window.innerWidth >= 768 && navbar.classList.contains("is-scrolled")) {
        event.preventDefault();
        const nextExpanded = !navbar.classList.contains("is-pill-expanded");
        setPillExpanded(nextExpanded);
      }
    });
  }

  // Klik di luar navbar saat posisi terbuka di tengah halaman akan menutup kembali pill
  document.addEventListener("pointerdown", (event) => {
    if (
      navbar &&
      navbar.classList.contains("is-scrolled") &&
      navbar.classList.contains("is-pill-expanded") &&
      !navbar.contains(event.target)
    ) {
      setPillExpanded(false);
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href");
      if (href) setActiveHref(href);
      if (navbar?.classList.contains("is-scrolled")) {
        setPillExpanded(false);
      }
    });
  });

  const updateOnScroll = () => {
    const isMobileBottomBar = window.innerWidth <= 767;
    const isScrolled = window.scrollY > 36;
    if (navbar) {
      navbar.classList.toggle("is-scrolled", isScrolled);
      if (!isScrolled || isMobileBottomBar) {
        setPillExpanded(false);
        navLogo?.removeAttribute("title");
      } else {
        navLogo?.setAttribute("title", "Klik untuk menampilkan/menyembunyikan menu");
        // Tutup kembali jika pengguna lanjut scroll jauh setelah membuka menu
        if (
          navbar.classList.contains("is-pill-expanded") &&
          expandedAtScrollY !== null &&
          Math.abs(window.scrollY - expandedAtScrollY) > 90
        ) {
          setPillExpanded(false);
        }
      }
    }

    const navHeight = isMobileBottomBar ? 60 : navbar?.offsetHeight || 72;
    const probeLine = window.scrollY + navHeight + Math.min(180, window.innerHeight * 0.28);

    let currentSectionId = "hero";
    for (const section of trackedSections) {
      if (section.offsetTop <= probeLine) {
        currentSectionId = section.id;
      } else {
        break;
      }
    }

    const footer = document.getElementById("contact");
    if (footer && window.scrollY + navHeight + 120 >= footer.offsetTop) {
      setActiveHref("#faq");
      return;
    }

    setActiveHref(sectionToNavHref[currentSectionId] || null);
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateOnScroll();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();
}

/**
 * 2. Interaksi Filter Tab Pilihan Desain (#02 Topographic vs #04 Heritage)
 */
function initDesignFilterTabs() {
  const tabs = Array.from(document.querySelectorAll("[data-design-filter]"));
  const cards = Array.from(document.querySelectorAll("[data-design-item]"));
  const grid = document.getElementById("designGrid");

  if (!tabs.length || !cards.length || !grid) return;

  const setFilter = (activeTab) => {
    const filter = activeTab.getAttribute("data-design-filter") || "all";

    tabs.forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab === activeTab));
    });

    grid.classList.toggle("is-single", filter !== "all");

    cards.forEach((card) => {
      const itemKey = card.getAttribute("data-design-item");
      const shouldShow = filter === "all" || itemKey === filter;
      const wasHidden = card.hasAttribute("hidden");
      if (shouldShow) {
        card.removeAttribute("hidden");
        if (wasHidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && card.animate) {
          card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
        }
      } else {
        card.setAttribute("hidden", "");
      }
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => setFilter(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + dir + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        setFilter(tabs[nextIndex]);
      }
    });
  });
}

/**
 * 2b. Interaksi FAQ Accordion (Hanya 1 Pertanyaan Terbuka pada Satu Waktu)
 */
function initFaqAccordion() {
  const faqItems = Array.from(document.querySelectorAll(".faq .faq__item"));
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq__trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isAlreadyOpen = item.classList.contains("is-open");

      // Tutup seluruh pertanyaan lain terlebih dahulu
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("is-open");
        otherItem.querySelector(".faq__trigger")?.setAttribute("aria-expanded", "false");
      });

      // Jika pertanyaan yang diklik sebelumnya tertutup, maka buka
      if (!isAlreadyOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/**
 * 3. Penanganan Fallback Gambar Otomatis
 * Bila file gambar di assets/images/ belum ada, tampilkan kotak rapi tanpa broken image
 */
function initImageFallbacks() {
  document.querySelectorAll("img.js-img-fallback").forEach((img) => {
    const handleBrokenImage = () => {
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";

      const label = img.getAttribute("data-fallback-label") || img.getAttribute("src") || "gambar-produk.png";
      const box = document.createElement("div");
      box.className = "img-fallback-placeholder";
      box.innerHTML = `<strong>Visual Produk</strong><span>Siapkan file: <code>assets/images/${label}</code></span>`;
      img.replaceWith(box);
    };

    img.addEventListener("error", handleBrokenImage);
    if (img.complete && img.naturalWidth === 0) {
      handleBrokenImage();
    }
  });
}

/**
 * 4. Memperbarui tahun di Footer secara otomatis
 */
function updateFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * 5. Membersihkan outline debug merah dari system.js apabila pengguna
 * menulis teks berkurung siku [ISI ...] di dalam CONFIG.
 */
function clearSystemPlaceholderGuards() {
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    el.removeAttribute("data-placeholder");
  });
  delete document.documentElement.dataset.placeholders;
}

/**
 * 6. Fallback Animasi Tasteskill 2.5 (Agar tetap jalan 100% walau index.html
 * dibuka langsung lewat klik 2x file:// tanpa local web server)
 */
function initTasteskillMotionFallbacks() {
  const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // A. Hamburger Menu Mobile (jika system.js tidak berjalan di file://)
  const nav = document.querySelector(".nav");
  const toggle = nav?.querySelector(".nav__toggle");
  if (nav && toggle && !toggle.dataset.boundFallback) {
    toggle.dataset.boundFallback = "1";
    // Beri jeda singkat untuk mengecek apakah system.js sudah menangani klik
    setTimeout(() => {
      if (document.documentElement.dataset.ready) return;
      const bars =
        '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      const cross =
        '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
      const setOpen = (open) => {
        nav.classList.toggle("is-open", open);
        document.body.classList.toggle("nav-locked", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.innerHTML = open ? cross : bars;
      };
      toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
      nav.addEventListener("click", (e) => {
        if (nav.classList.contains("is-open") && e.target.closest("a[href]")) setOpen(false);
      });
    }, 150);
  }

  // B. Interactive Product Hotspots (.ly-spot di Hero)
  setTimeout(() => {
    document.querySelectorAll(".ly-spot").forEach((el) => {
      if (el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      const btn = el.querySelector(":scope > button");
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const nextOpen = !el.classList.contains("is-open");
        document.querySelectorAll(".ly-spot.is-open").forEach((other) => {
          if (other !== el) {
            other.classList.remove("is-open");
            other.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
          }
        });
        el.classList.toggle("is-open", nextOpen);
        btn.setAttribute("aria-expanded", String(nextOpen));
      });
    });
    document.addEventListener("pointerdown", (e) => {
      if (!e.target.closest(".ly-spot")) {
        document.querySelectorAll(".ly-spot.is-open").forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(":scope > button")?.setAttribute("aria-expanded", "false");
        });
      }
    });
  }, 150);

  // C. Live Word di Hero H1 ([data-ly-word]) — aktif di HP (< 640px) maupun saat file://
  setTimeout(() => {
    document.querySelectorAll("[data-ly-word]").forEach((slot) => {
      if (slot.dataset.mobileLoopBound === "1") return;
      const alreadyMountedByLayout = Boolean(slot.querySelector("span"));
      // Jika sudah di-mount oleh layout.js di layar desktop (>= 640px), biarkan layout.js yang menjalankan
      if (alreadyMountedByLayout && window.innerWidth >= 640) return;
      // Jika dibuka lewat http/https namun layout.js belum selesai download ui.js, tunggu sampai layout.js mount span-nya
      if (!alreadyMountedByLayout && window.location.protocol !== "file:") return;

      slot.dataset.mobileLoopBound = "1";
      let spans = Array.from(slot.querySelectorAll("span"));
      if (!spans.length) {
        let words;
        try {
          words = JSON.parse(slot.dataset.lyWord);
        } catch {
          return;
        }
        const first = slot.textContent.trim();
        words = [first, ...words.filter((w) => w !== first)];
        if (words.length < 2) return;
        slot.textContent = "";
        spans = words.map((w, i) => {
          const s = document.createElement("span");
          s.textContent = w;
          if (i) s.className = "is-next";
          slot.append(s);
          return s;
        });
      }

      if (isReduced || spans.length < 2) return;

      let at = 0;
      let busy = false;
      const runCycle = async () => {
        if (busy) return;
        busy = true;
        while (true) {
          await new Promise((r) => setTimeout(r, 2200));
          const next = (at + 1) % spans.length;
          const cur = at;
          spans[cur].className = "is-out";
          spans[next].className = "";
          at = next;
          await new Promise((r) => setTimeout(r, 620));
          spans[cur].style.transition = "none";
          spans[cur].className = "is-next";
          void spans[cur].offsetWidth;
          spans[cur].style.transition = "";
        }
      };
      runCycle();
    });
  }, 700);

  // D. Sliding Pill Indicator pada Tab Desain (.tabs[role="tablist"]) bila motion.js belum jalan
  setTimeout(() => {
    document.querySelectorAll('.tabs[role="tablist"]').forEach((list) => {
      if (list.querySelector(":scope > .m-tab-ind")) return;
      const ind = document.createElement("span");
      ind.className = "m-tab-ind";
      ind.setAttribute("aria-hidden", "true");
      list.prepend(ind);
      list.classList.add("m-has-ind");
      const place = () => {
        const sel = list.querySelector('[role="tab"][aria-selected="true"]');
        if (!sel) return;
        ind.style.setProperty("--x", `${sel.offsetLeft}px`);
        ind.style.setProperty("--y", `${sel.offsetTop}px`);
        ind.style.setProperty("--w", `${sel.offsetWidth}px`);
        ind.style.setProperty("--h", `${sel.offsetHeight}px`);
      };
      place();
      new MutationObserver(place).observe(list, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
      window.addEventListener("resize", place, { passive: true });
    });
  }, 180);

  // E. Animasi Alur Pre-Order Halus (01 -> 02 -> 03 -> 04) — Bebas Kedip & 60fps di HP maupun Laptop
  document.querySelectorAll("[data-order-steps]").forEach((box) => {
    const items = Array.from(box.querySelectorAll("[data-step]"));
    if (!items.length) return;

    // Pastikan tidak ada class .is-off sisa dari layout.js
    items.forEach((el) => el.classList.remove("is-off"));

    if (isReduced) {
      items.forEach((el) => el.classList.add("is-step-done"));
      return;
    }

    let activeIndex = 0;
    let isVisible = true;
    let manualHoldUntil = 0;

    const applyStepState = (currentIdx, isResetting = false) => {
      items.forEach((item, idx) => {
        if (isResetting) {
          item.classList.remove("is-step-active", "is-step-done");
          item.classList.add("is-step-reset");
          return;
        }
        item.classList.remove("is-step-reset");
        const isActive = idx === currentIdx;
        const isDone = idx < currentIdx;
        item.classList.toggle("is-step-active", isActive);
        item.classList.toggle("is-step-done", isDone);
      });
    };

    // Izinkan pengguna menyentuh/hover kartu langkah secara langsung
    items.forEach((item, idx) => {
      const activateManual = () => {
        manualHoldUntil = Date.now() + 2600;
        activeIndex = idx;
        applyStepState(activeIndex, false);
      };
      item.addEventListener("pointerenter", activateManual, { passive: true });
      item.addEventListener("click", activateManual, { passive: true });
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
          });
        },
        { threshold: 0.1 }
      );
      io.observe(box);
    }

    // Mulai dari langkah 01
    applyStepState(0, false);

    const stepDuration = 1450;
    const endHoldDuration = 1100;
    const resetFadeDuration = 380;

    const runSmoothLoop = async () => {
      while (true) {
        await new Promise((r) => setTimeout(r, stepDuration));
        if (!isVisible || Date.now() < manualHoldUntil) continue;

        if (activeIndex < items.length - 1) {
          activeIndex += 1;
          applyStepState(activeIndex, false);
        } else {
          // Setelah langkah 04 selesai, tahan sebentar lalu reset halus ke langkah 01
          await new Promise((r) => setTimeout(r, endHoldDuration));
          if (Date.now() < manualHoldUntil) continue;
          applyStepState(-1, true);
          await new Promise((r) => setTimeout(r, resetFadeDuration));
          activeIndex = 0;
          applyStepState(0, false);
        }
      }
    };

    runSmoothLoop();
  });
}

/**
 * 7. Lightbox / Modal Perbesar Gambar Preview Lanyard & Carabiner (#desain)
 */
function initDesignLightbox() {
  const lightbox = document.getElementById("designLightbox");
  const lightboxImg = document.getElementById("designLightboxImg");
  const lightboxStage = document.getElementById("designLightboxStage");
  const lightboxCaption = document.getElementById("designLightboxCaption");
  const lightboxHint = document.getElementById("designLightboxHint");
  const zoomToggleBtn = document.getElementById("lightboxZoomToggle");

  if (!lightbox || !lightboxImg || !lightboxStage) return;

  let lastTrigger = null;

  const setZoomed = (zoomed) => {
    lightboxStage.classList.toggle("is-zoomed", zoomed);
    if (zoomToggleBtn) {
      zoomToggleBtn.setAttribute("aria-pressed", String(zoomed));
      zoomToggleBtn.textContent = zoomed ? "Ukuran Normal" : "Perbesar 2x";
    }
  };

  const openLightbox = (trigger) => {
    const src = trigger.getAttribute("data-zoom-src") || trigger.querySelector("img")?.getAttribute("src");
    if (!src) return;
    const caption = trigger.getAttribute("data-zoom-caption") || trigger.querySelector("img")?.getAttribute("alt") || "Preview Desain Clipsi";
    const type = trigger.getAttribute("data-zoom-type") || "carabiner";
    const isStrip = type === "strip";

    lastTrigger = trigger;
    lightboxStage.classList.toggle("is-strip", isStrip);
    setZoomed(false);

    lightboxImg.src = src;
    lightboxImg.alt = caption;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxHint) {
      lightboxHint.textContent = isStrip
        ? "Geser gambar ke kanan/kiri untuk melihat seluruh motif lanyard. Klik 'Perbesar 2x' untuk detail lebih dekat."
        : "Klik 'Perbesar 2x' untuk melihat detail tekstur cetak carabiner lebih dekat, atau tekan ESC untuk menutup.";
    }

    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    lightboxStage.scrollLeft = 0;
    lightboxStage.scrollTop = 0;
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    setZoomed(false);
    const orderModal = document.getElementById("orderModal");
    if (!orderModal || orderModal.hidden) {
      document.body.classList.remove("modal-open");
    }
    lastTrigger?.focus();
    lastTrigger = null;
  };

  document.querySelectorAll(".js-zoom-trigger").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el));
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(el);
      }
    });
  });

  zoomToggleBtn?.addEventListener("click", () => {
    setZoomed(!lightboxStage.classList.contains("is-zoomed"));
  });

  // Izinkan klik-tarik (drag-to-scroll) secara nyaman pada pita lanyard di desktop
  let isDragging = false;
  let dragStartX = 0;
  let dragStartLeft = 0;
  lightboxStage.addEventListener("pointerdown", (e) => {
    if (!lightboxStage.classList.contains("is-strip")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartLeft = lightboxStage.scrollLeft;
  });
  lightboxStage.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    lightboxStage.scrollLeft = dragStartLeft - (e.clientX - dragStartX);
  });
  const endDrag = () => {
    isDragging = false;
  };
  lightboxStage.addEventListener("pointerup", endDrag);
  lightboxStage.addEventListener("pointercancel", endDrag);
  lightboxStage.addEventListener("pointerleave", endDrag);

  lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}