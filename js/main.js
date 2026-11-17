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
  googleSheetWebhookUrl: "https://script.google.com/macros/s/AKfycbyreDTAOFx19ebt9sN-ZqhKDyUIFXyGjkXaEfSkt4sGiJFjPljad84LKJ2Qiiyv2QsqZg/exec", // <-- [GANTI] URL Web App Google Apps Script
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeNFlDy4ZhfU9HAZ2YaCUx3r0td3nBr6Il16fIkiFWhFvYEeg/viewform?usp=dialog", // <-- [CADANGAN] Link Google Form bila orderMode = "legacy"

  // 2b. INFORMASI PEMBAYARAN DI WEB (TAMPIL SETELAH CUSTOMER SUBMIT PESANAN)
  payment: {
    confirmationWindow: "1x24 jam",
    qrisMerchantName: "DINTA - MERCANT, JATIASIH",
    qrisImage: "assets/images/qris-clipsi.png?v=16", // <-- Gambar QRIS resmi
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
  poCloseDate: "Segera Ditutup", // <-- [GANTI] Contoh: "25 November 2026"
  productionEstimate: "7–10 Hari Kerja",   // <-- [GANTI] Estimasi waktu produksi vendor
  codLocation: "Area Kampus Tel-U Jakarta & Market Day", // <-- [GANTI] Lokasi detail COD kampus
  dpPolicy: "Bisa DP atau Langsung Lunas via QRIS",      // <-- [GANTI] Ketentuan pembayaran DP
  warrantyClaimWindow: "Maksimal 2x24 Jam Sejak COD",    // <-- [GANTI] Batas klaim garansi tukar baru

  // 5. AKUN SOSIAL MEDIA RESMI TIM
  social: {
    instagramUrl: "https://www.instagram.com/clipsi.studio/", // <-- [GANTI] URL Instagram
    instagramHandle: "@clipsi.studio",                        // <-- [GANTI] Username Instagram
    tiktokUrl: "https://tiktok.com/@ISI_USERNAME_TIKTOK",     // <-- [GANTI] URL TikTok
    tiktokHandle: "@clipsi.studio"                            // <-- [GANTI] Username TikTok
  },

  // 6. FOTO PRODUK ASLI CARABINER
  useRealCarabinerPhoto: true,
  carabinerPhotoPath: "assets/images/carabiner-white.jpg"
};

/* ============================================================================
   INISIALISASI HALAMAN (BEKERJA BERSAMA ASSETS/SYSTEM.JS & MOTION.JS)
   ============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig();
  initDirectWebOrder();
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
      link.setAttribute("href", "#order-form");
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

  // State pesanan aktif di Step 2
  let currentOrder = null;
  let uploadedProofDataUrl = "";
  let uploadedProofName = "";
  let isProofVerified = false;

  // Helper konversi teks Rupiah ("Rp 30.000") ke angka (30000) dan sebaliknya
  const parseRupiah = (str) => Number(String(str || "").replace(/[^0-9]/g, "")) || 0;
  const formatRupiah = (num) => "Rp " + Math.round(num).toLocaleString("id-ID");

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

  // Update tampilan pilihan desain & kalkulasi harga saat paket/jumlah/skema bayar berubah
  const updateFormState = () => {
    const selectedRadio = pkgRadios.find((r) => r.checked) || pkgRadios[0];
    const pkgVal = selectedRadio ? selectedRadio.value : "bundling";

    pkgOptions.forEach((labelEl) => {
      const radio = labelEl.querySelector('input[type="radio"]');
      labelEl.classList.toggle("is-selected", Boolean(radio?.checked));
    });

    const showLanyard = pkgVal === "bundling" || pkgVal === "lanyard";
    const showCarabiner = pkgVal === "bundling" || pkgVal === "carabiner";

    if (fieldLanyard) fieldLanyard.hidden = !showLanyard;
    if (fieldCarabiner) fieldCarabiner.hidden = !showCarabiner;
    if (designsRow) {
      designsRow.classList.toggle("is-single-design", !(showLanyard && showCarabiner));
    }

    const qty = Math.max(1, Math.min(100, Number(qtyInput?.value) || 1));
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
  paymentScheme?.addEventListener("change", updateFormState);
  qtyInput?.addEventListener("input", updateFormState);

  qtyMinus?.addEventListener("click", () => {
    const cur = Number(qtyInput?.value) || 1;
    if (qtyInput && cur > 1) {
      qtyInput.value = String(cur - 1);
      updateFormState();
    }
  });

  qtyPlus?.addEventListener("click", () => {
    const cur = Number(qtyInput?.value) || 1;
    if (qtyInput && cur < 100) {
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
      // Jika sebelumnya berada di Step 2 yang belum selesai bayar, batalkan ringkasan order sementara itu
      if (!isProofVerified) {
        currentOrder = null;
        resetStep2ProofState();
      }
      if (modalTitle) modalTitle.textContent = "Cek Riwayat Pembelian";
      if (modalTabsWrap) modalTabsWrap.hidden = false;
      form.hidden = true;
      successView.hidden = true;
      if (historyView) historyView.hidden = false;
      setTimeout(() => historyPhoneInput?.focus(), 60);
    } else {
      if (historyView) historyView.hidden = true;
      if (currentOrder && !successView.hidden) {
        if (modalTitle) modalTitle.textContent = "Ringkasan Pesanan & Pembayaran";
      } else {
        if (modalTitle) modalTitle.textContent = "Formulir Pemesanan Clipsi";
        if (modalTabsWrap) modalTabsWrap.hidden = false;
        form.hidden = false;
        successView.hidden = true;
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
      switchModalTab("history");
      return;
    }

    // Jika membuka form baru sementara ada ringkasan yang belum dibayar, bersihkan dulu
    if (!isProofVerified) {
      currentOrder = null;
    }

    if (modalTitle) modalTitle.textContent = "Formulir Pemesanan Clipsi";
    if (modalTabsWrap) modalTabsWrap.hidden = false;
    if (historyView) historyView.hidden = true;
    form.hidden = false;
    successView.hidden = true;
    tabBtnOrder?.classList.add("is-active");
    tabBtnOrder?.setAttribute("aria-selected", "true");
    tabBtnHistory?.classList.remove("is-active");
    tabBtnHistory?.setAttribute("aria-selected", "false");

    if (pkg) {
      const targetRadio = pkgRadios.find((r) => r.value === pkg);
      if (targetRadio) targetRadio.checked = true;
    }

    if (design) {
      const designOptionVal = design === "heritage" ? "#02 Heritage" : "#01 Topographic";
      if (selectLanyard) selectLanyard.value = designOptionVal;
      if (selectCarabiner) selectCarabiner.value = designOptionVal;
    }

    updateFormState();
    modal.hidden = false;
    document.body.classList.add("modal-open");

    setTimeout(() => {
      nameInput?.focus();
    }, 80);
  };

  const closeOrderModal = () => {
    // Bila modal ditutup saat masih di fase Ringkasan & belum bayar, otomatis batalkan order tersebut
    if (!isProofVerified) {
      currentOrder = null;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  // Tangkap klik pada semua tombol Pre-Order (.js-wa-order kecuali yang khusus chat WA, dan .js-gdrive-form)
  document.querySelectorAll(".js-wa-order, .js-gdrive-form").forEach((btn) => {
    if (btn.getAttribute("data-wa-only") === "true") return;
    btn.addEventListener("click", (event) => {
      if (CONFIG.orderMode !== "web") return;
      event.preventDefault();
      const pkg = btn.getAttribute("data-order-pkg") || null;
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

  // Aksi Tombol Back di Step 2: Kembali ke penentuan produk & hapus ringkasan pesanan yang belum dibayar
  backToFormBtn?.addEventListener("click", () => {
    currentOrder = null;
    resetStep2ProofState();
    if (modalTitle) modalTitle.textContent = "Formulir Pemesanan Clipsi";
    if (modalTabsWrap) modalTabsWrap.hidden = false;
    successView.hidden = true;
    if (historyView) historyView.hidden = true;
    form.hidden = false;
    modal.querySelector(".order-modal__dialog")?.scrollTo({ top: 0, behavior: "smooth" });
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
      // Kompres ringan agar preview & render PDF tetap cepat dan tajam
      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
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
          uploadedProofDataUrl = c.toDataURL("image/jpeg", 0.88);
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
      currentOrder.paymentSender = senderVal;
      currentOrder.proofFileName = uploadedProofName || "bukti-bayar.jpg";
      currentOrder.proofDataUrl = uploadedProofDataUrl;
      currentOrder.orderStatus = "Sudah Upload Bukti Pembayaran";
      const baseNote = currentOrder.rawNotes && currentOrder.rawNotes !== "-" ? `${currentOrder.rawNotes} | ` : "";
      currentOrder.notes = `${baseNote}[Bukti Bayar: ${senderVal} - ${currentOrder.proofFileName}]`;

      // Simpan ke localStorage browser customer
      try {
        const savedOrders = JSON.parse(localStorage.getItem("clipsi_orders_history") || "[]");
        const existingIdx = savedOrders.findIndex((o) => o.orderId === currentOrder.orderId);
        if (existingIdx >= 0) {
          savedOrders[existingIdx] = currentOrder;
        } else {
          savedOrders.unshift(currentOrder);
        }
        localStorage.setItem("clipsi_orders_history", JSON.stringify(savedOrders.slice(0, 15)));
      } catch {
        // Abaikan bila mode private memblokir localStorage
      }

      // Kirim ke Google Sheets melalui Google Apps Script Webhook (tanpa mengirim base64 panjang agar ringan)
      const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();
      const isWebhookConfigured =
        webhookUrl.startsWith("https://script.google.com/") && !webhookUrl.includes("ISI_URL_APPS_SCRIPT");

      if (isWebhookConfigured) {
        const { proofDataUrl: _omitProofImg, ...sheetPayload } = currentOrder;
        try {
          await fetch(webhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: {
              "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(sheetPayload)
          });
        } catch (err) {
          console.warn("Gagal mengirim ke webhook, pesanan tetap tersimpan lokal:", err);
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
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
    updateFormState();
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

  const renderHistoryCards = (orders, queriedPhone) => {
    if (!historyResultsList) return;
    if (!orders.length) {
      historyResultsList.innerHTML = `
        <div class="order-history-empty">
          Belum ditemukan riwayat pesanan untuk nomor WhatsApp <strong>${queriedPhone}</strong>.<br />
          Pastikan nomor yang dimasukkan sama dengan nomor saat memesan.
        </div>
      `;
      return;
    }

    historyResultsList.innerHTML = orders
      .map((item, idx) => {
        const statusStr = formatOrderStatusLabel(item.orderStatus);
        const isDoneStatus = /diterima|lunas|selesai|siap|sudah|terkirim/i.test(statusStr);
        const pillClass = isDoneStatus ? "order-status-pill is-paid" : "order-status-pill";
        const itemDesc =
          item.itemSummary ||
          `${item.quantity || 1}x ${item.packageType || "Paket Clipsi"} (Lanyard: ${item.lanyardDesign || "-"}, Carabiner: ${item.carabinerDesign || "-"})`;
        const totalText = item.paymentDisplay || item.amountToPayNow || item.totalPrice || "-";

        return `
          <article class="order-history-card">
            <div class="order-history-card__head">
              <div>
                <strong class="order-history-card__code">${item.orderId || "#CLIPSI"}</strong>
                <span class="order-history-card__date">${item.timestamp || "-"}</span>
              </div>
              <span class="${pillClass}">${statusStr}</span>
            </div>

            <dl class="order-receipt-list">
              <div>
                <dt>Nama Pemesan</dt>
                <dd>${item.customerName || "-"}</dd>
              </div>
              <div>
                <dt>Pesanan</dt>
                <dd>${itemDesc}</dd>
              </div>
              <div>
                <dt>Skema Bayar</dt>
                <dd>${item.paymentScheme || "-"}</dd>
              </div>
              <div>
                <dt>Pengambilan</dt>
                <dd>${item.pickupMethod || "-"}</dd>
              </div>
            </dl>

            <div class="order-history-card__foot">
              <span class="order-history-card__total">Nominal: ${totalText}</span>
              <button type="button" class="btn btn--pdf order-history-pdf-btn js-history-pdf" data-history-idx="${idx}">
                <svg class="btn-pdf__icon" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M6 6V3.5A1.5 1.5 0 0 1 7.5 2h5A1.5 1.5 0 0 1 14 3.5V6m-8 8H4.5A1.5 1.5 0 0 1 3 12.5v-4A2.5 2.5 0 0 1 5.5 6h9A2.5 2.5 0 0 1 17 8.5v4a1.5 1.5 0 0 1-1.5 1.5H14m-8-3h8v5.5A1.5 1.5 0 0 1 12.5 18h-5A1.5 1.5 0 0 1 6 16.5V11Z"
                    fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>Cetak Bukti PDF</span>
              </button>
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

    // 1. Ambil riwayat dari localStorage perangkat ini
    let allSavedLocal = [];
    let localMatches = [];
    try {
      allSavedLocal = JSON.parse(localStorage.getItem("clipsi_orders_history") || "[]");
      localMatches = allSavedLocal.filter((o) => normalizeIndoPhone(o.customerPhone) === normPhone);
    } catch {
      localMatches = [];
    }

    // 2. Ambil riwayat live dari Google Sheets (dengan cache-buster agar perubahan status di SPS langsung terbaca)
    let remoteMatches = [];
    const webhookUrl = String(CONFIG.googleSheetWebhookUrl || "").trim();
    const isWebhookConfigured =
      webhookUrl.startsWith("https://script.google.com/") && !webhookUrl.includes("ISI_URL_APPS_SCRIPT");

    if (isWebhookConfigured) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 7000);
        const res = await fetch(`${webhookUrl}?phone=${encodeURIComponent(normPhone)}&_t=${Date.now()}`, {
          method: "GET",
          cache: "no-store",
          signal: controller.signal
        });
        clearTimeout(timer);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.orders)) {
            remoteMatches = data.orders.map((r) => ({
              ...r,
              customerPhone: normPhone,
              orderStatus: formatOrderStatusLabel(r.orderStatus)
            }));
          }
        }
      } catch {
        // Fallback ke localMatches bila Apps Script belum di-update dengan doGet
      }
    }

    // Gabungkan data (prioritaskan status terbaru dari Google Sheets seperti "Sudah Diterima Pembeli", dan sinkronkan ke localStorage)
    const mergedMap = new Map();
    localMatches.forEach((loc) => {
      const normalizedLoc = {
        ...loc,
        orderStatus: formatOrderStatusLabel(loc.orderStatus)
      };
      if (normalizedLoc.orderId) mergedMap.set(String(normalizedLoc.orderId).trim(), normalizedLoc);
    });

    remoteMatches.forEach((rem) => {
      const key = String(rem.orderId || `${rem.timestamp}-${rem.packageType}`).trim();
      const existingLoc = mergedMap.get(key);
      mergedMap.set(key, {
        ...(existingLoc || {}),
        ...rem,
        orderStatus: formatOrderStatusLabel(rem.orderStatus),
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
            orderStatus: formatOrderStatusLabel(item.orderStatus)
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

    const selectedRadio = pkgRadios.find((r) => r.checked) || pkgRadios[0];
    const pkgVal = selectedRadio ? selectedRadio.value : "bundling";
    const { label: packageLabel, unitPrice } = getPackageMeta(pkgVal);
    const qty = Math.max(1, Math.min(100, Number(qtyInput?.value) || 1));
    const fullTotal = unitPrice * qty;
    const scheme = String(paymentScheme?.value || "Lunas (QRIS / Transfer)");
    const isDp = scheme.toLowerCase().includes("dp");
    const payNow = isDp ? Math.ceil(fullTotal * 0.5) : fullTotal;

    const lanyardChoice =
      pkgVal === "bundling" || pkgVal === "lanyard" ? String(selectLanyard?.value || "#01 Topographic") : "-";
    const carabinerChoice =
      pkgVal === "bundling" || pkgVal === "carabiner" ? String(selectCarabiner?.value || "#01 Topographic") : "-";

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

    currentOrder = {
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
      paymentDisplay: isDp
        ? `${formatRupiah(payNow)} (Total: ${formatRupiah(fullTotal)})`
        : formatRupiah(fullTotal),
      paymentScheme: scheme,
      pickupMethod: String(pickupSelect?.value || "COD Kampus Tel-U Jakarta (Gratis)"),
      rawNotes,
      notes: rawNotes,
      paymentSender: "-",
      proofFileName: "-",
      orderStatus: "Menunggu Pembayaran"
    };

    resetStep2ProofState();

    // Isi Ringkasan Pesanan di Step 2 (Murni di Web)
    if (summaryOrderId) summaryOrderId.textContent = orderId;
    if (summaryCustomer) summaryCustomer.textContent = customerName;
    if (summaryPhone) summaryPhone.textContent = cleanPhone;
    if (summaryItems) summaryItems.textContent = itemDesc;
    if (summaryPickup) summaryPickup.textContent = currentOrder.pickupMethod;
    if (summaryPayLabel) {
      summaryPayLabel.textContent = isDp ? "Nominal Transfer (DP 50%)" : "Total Nominal Transfer";
    }
    if (summaryTotalPay) {
      summaryTotalPay.textContent = currentOrder.paymentDisplay;
    }

    // Beralih ke tampilan sukses & instruksi pembayaran QRIS (sembunyikan tab bar selama di Step 2 agar fokus bayar atau klik Back)
    if (modalTitle) modalTitle.textContent = "Ringkasan Pesanan & Pembayaran";
    if (modalTabsWrap) modalTabsWrap.hidden = true;
    form.hidden = true;
    if (historyView) historyView.hidden = true;
    successView.hidden = false;
    modal.querySelector(".order-modal__dialog")?.scrollTo({ top: 0, behavior: "smooth" });
  });

  updateFormState();
}

/**
 * 1a-PDF. Generator Bukti Order PDF Resmi Clipsi (Tanpa Library Eksternal)
 * Menggambar bukti order resolusi tinggi (A4) lengkap dengan detail transaksi
 * serta foto bukti pembayaran, lalu mengunduhnya sebagai file .pdf asli.
 */
async function generateAndDownloadOrderPdf(order, proofDataUrl) {
  const width = 1240;
  const height = 1754;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Helper menggambar kotak bersudut membulat
  const drawRoundRect = (x, y, w, h, r, fill, stroke, lineWidth = 2) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  };

  // Helper membungkus teks panjang
  const wrapText = (text, maxWidth) => {
    const words = String(text || "-").split(/\s+/);
    const lines = [];
    let current = "";
    words.forEach((word) => {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);
    return lines.length ? lines : ["-"];
  };

  // 1. Latar Belakang Kertas A4
  ctx.fillStyle = "#f7f3ec";
  ctx.fillRect(0, 0, width, height);

  // 2. Banner Header Merah Telkom University
  drawRoundRect(64, 56, width - 128, 176, 24, "#b01c22", null);

  // Ikon Ring Clipsi di Header
  ctx.beginPath();
  ctx.arc(132, 144, 24, 0, Math.PI * 2);
  ctx.strokeStyle = "#f7f3ec";
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.fillStyle = "#f7f3ec";
  ctx.font = "bold 40px system-ui, -apple-system, sans-serif";
  ctx.fillText("Clipsi Studio", 176, 134);

  ctx.fillStyle = "#f5d0d2";
  ctx.font = "500 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("Bukti Pre-Order Resmi · Merchandise Telkom University Jakarta", 176, 174);

  // Badge Status di kanan atas Header PDF
  const pdfStatusLabel = String(order.orderStatus || "Sudah Upload Bukti Pembayaran")
    .replace(/\s*\(Menunggu Verifikasi\)/gi, "")
    .toUpperCase();
  drawRoundRect(width - 480, 108, 376, 68, 34, "#ffffff", null);
  ctx.fillStyle = "#15803d";
  ctx.font = "bold 20px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`✓ ${pdfStatusLabel}`, width - 292, 150);
  ctx.textAlign = "left";

  // 3. Kartu Detail Pesanan
  drawRoundRect(64, 264, width - 128, 720, 24, "#ffffff", "#d8cfc2", 2);

  // Kode Pesanan & Waktu
  ctx.fillStyle = "#625a52";
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText("KODE PESANAN", 108, 322);

  ctx.fillStyle = "#b01c22";
  ctx.font = "bold 46px system-ui, -apple-system, sans-serif";
  ctx.fillText(order.orderId || "#CLIPSI-0000", 108, 376);

  ctx.textAlign = "right";
  ctx.fillStyle = "#625a52";
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText("WAKTU TRANSAKSI", width - 108, 322);
  ctx.fillStyle = "#221f1c";
  ctx.font = "600 24px system-ui, -apple-system, sans-serif";
  ctx.fillText(order.timestamp || "-", width - 108, 366);
  ctx.textAlign = "left";

  // Garis pemisah
  ctx.strokeStyle = "#e2d9cc";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(108, 408);
  ctx.lineTo(width - 108, 408);
  ctx.stroke();

  // Tabel Baris Informasi
  const rows = [
    ["Nama Pemesan", order.customerName || "-"],
    ["Nomor WhatsApp", order.customerPhone || "-"],
    ["Paket & Varian Desain", order.itemSummary || `${order.quantity}x ${order.packageType}`],
    ["Skema Pembayaran", order.paymentScheme || "-"],
    ["Pengirim / Metode Bayar", order.paymentSender || "-"],
    ["Metode Pengambilan", order.pickupMethod || "-"],
    ["Catatan Pesanan", order.rawNotes || "-"]
  ];

  let curY = 458;
  rows.forEach(([label, val]) => {
    ctx.fillStyle = "#625a52";
    ctx.font = "500 23px system-ui, -apple-system, sans-serif";
    ctx.fillText(label, 108, curY);

    ctx.fillStyle = "#221f1c";
    ctx.font = "600 23px system-ui, -apple-system, sans-serif";
    const lines = wrapText(val, 620);
    lines.forEach((line, idx) => {
      ctx.fillText(line, 480, curY + idx * 32);
    });
    curY += Math.max(54, lines.length * 32 + 22);
  });

  // Kotak Highlight Total Nominal Transfer
  drawRoundRect(108, 868, width - 216, 86, 16, "#f7f3ec", "#b01c22", 2);
  ctx.fillStyle = "#221f1c";
  ctx.font = "bold 25px system-ui, -apple-system, sans-serif";
  ctx.fillText("TOTAL NOMINAL PEMBAYARAN", 140, 920);

  ctx.textAlign = "right";
  ctx.fillStyle = "#b01c22";
  ctx.font = "bold 32px system-ui, -apple-system, sans-serif";
  ctx.fillText(order.paymentDisplay || order.amountToPayNow || "-", width - 140, 922);
  ctx.textAlign = "left";

  // 4. Kotak Lampiran Foto Bukti Pembayaran
  drawRoundRect(64, 1016, width - 128, 560, 24, "#ffffff", "#d8cfc2", 2);
  ctx.fillStyle = "#221f1c";
  ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
  ctx.fillText("LAMPIRAN BUKTI PEMBAYARAN", 108, 1066);

  ctx.fillStyle = "#625a52";
  ctx.font = "500 20px system-ui, -apple-system, sans-serif";
  const cleanPdfStatus = String(order.orderStatus || "Sudah Upload Bukti Pembayaran").replace(
    /\s*\(Menunggu Verifikasi\)/gi,
    ""
  );
  ctx.fillText(`File: ${order.proofFileName || "bukti-bayar.jpg"} · Status: ${cleanPdfStatus}`, 108, 1100);

  if (proofDataUrl) {
    await new Promise((resolve) => {
      const proofImg = new Image();
      proofImg.onload = () => {
        const boxX = 108;
        const boxY = 1124;
        const boxW = width - 216;
        const boxH = 420;
        drawRoundRect(boxX, boxY, boxW, boxH, 14, "#f7f3ec", "#e2d9cc", 1.5);

        const scale = Math.min((boxW - 32) / proofImg.width, (boxH - 32) / proofImg.height);
        const drawW = proofImg.width * scale;
        const drawH = proofImg.height * scale;
        const drawX = boxX + (boxW - drawW) / 2;
        const drawY = boxY + (boxH - drawH) / 2;
        ctx.drawImage(proofImg, drawX, drawY, drawW, drawH);
        resolve();
      };
      proofImg.onerror = () => resolve();
      proofImg.src = proofDataUrl;
    });
  } else {
    drawRoundRect(108, 1124, width - 216, 420, 14, "#f7f3ec", "#e2d9cc", 1.5);
    ctx.textAlign = "center";
    ctx.fillStyle = "#15803d";
    ctx.font = "bold 28px system-ui, -apple-system, sans-serif";
    ctx.fillText("✓ DATA PESANAN TERCATAT DI SISTEM CLIPSI", width / 2, 1318);
    ctx.fillStyle = "#625a52";
    ctx.font = "500 22px system-ui, -apple-system, sans-serif";
    ctx.fillText(`Status: ${order.orderStatus || "Sudah Upload Bukti"}`, width / 2, 1364);
    ctx.textAlign = "left";
  }

  // 5. Footer Bukti Order
  ctx.fillStyle = "#625a52";
  ctx.font = "500 20px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    "Simpan dokumen PDF ini sebagai bukti sah saat pengambilan COD di Kampus Telkom University Jakarta / Market Day.",
    width / 2,
    1636
  );
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillStyle = "#b01c22";
  ctx.fillText(
    `Kontak Admin Clipsi: ${CONFIG.whatsappDisplay} · Instagram: ${CONFIG.social.instagramHandle}`,
    width / 2,
    1672
  );

  // 6. Konversi Canvas JPEG menjadi File Dokumen PDF (A4 595.28 x 841.89 pt)
  const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.92);
  const base64Data = jpegDataUrl.split(",")[1] || "";
  const binaryStr = atob(base64Data);
  const jpegBytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) {
    jpegBytes[i] = binaryStr.charCodeAt(i);
  }

  const pdfBytes = buildSinglePageJpegPdf(jpegBytes, width, height);
  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const cleanCode = String(order.orderId || "CLIPSI").replace(/[^a-zA-Z0-9_-]/g, "");
  const a = document.createElement("a");
  a.href = url;
  a.download = `Bukti-Order-${cleanCode}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

/**
 * Membungkus byte JPEG ke dalam kontainer dokumen PDF 1.3 standar ukuran A4
 */
function buildSinglePageJpegPdf(jpegBytes, imgWidth, imgHeight) {
  const pageW = 595.28;
  const pageH = 841.89;
  const encoder = new TextEncoder();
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

  pushStr("%PDF-1.3\n%\xFF\xFF\xFF\xFF\n");

  // Object 1: Catalog
  offsets.push(byteLength);
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // Object 2: Pages
  offsets.push(byteLength);
  pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");

  // Object 3: Page
  offsets.push(byteLength);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 ${pageW} ${pageH}] /Contents 5 0 R >>\nendobj\n`
  );

  // Object 4: Image XObject (JPEG)
  offsets.push(byteLength);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr("\nendstream\nendobj\n");

  // Object 5: Content Stream
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(byteLength);
  pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

  // Xref & Trailer
  const xrefOffset = byteLength;
  pushStr("xref\n0 6\n0000000000 65535 f \n");
  for (let i = 1; i <= 5; i++) {
    const off = String(offsets[i]).padStart(10, "0");
    pushStr(`${off} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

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
