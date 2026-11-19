/**
 * ============================================================================
 * QRIS-DYNAMIC.JS — Konverter QRIS Statis -> QRIS Dinamis (Standar EMVCo / ASPI)
 * + Encoder QR Code ISO/IEC 18004 (Byte Mode, EC Level M, Versi 1–15)
 * 100% Mandiri / Offline (Tanpa Library atau API Eksternal)
 * ============================================================================
 */

(function (global) {
  "use strict";

  /**
   * 1. Hitung Checksum EMVCo CRC-16/CCITT-FALSE (Polynomial 0x1021, Init 0xFFFF)
   */
  function crc16CcittFalse(str) {
    let crc = 0xffff;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, "0");
  }

  /**
   * 2. Konversi Payload QRIS Statis -> QRIS Dinamis dengan Nominal Otomatis (Tag 54)
   *    - Mengubah Tag 01 dari "010211" (Statis) -> "010212" (Dinamis)
   *    - Menyisipkan Tag 54 (Transaction Amount) tepat sebelum Tag "5802ID"
   *    - Menghitung ulang CRC-16 pada Tag "6304"
   */
  function buildDynamicQrisPayload(staticPayload, amountRupiah) {
    const cleanStatic = String(staticPayload || "").trim();
    const amount = Math.max(1, Math.round(Number(amountRupiah) || 0));
    if (!cleanStatic || cleanStatic.length < 40) return "";

    // Hapus checksum 4 karakter terakhir setelah "6304"
    const crcTagIdx = cleanStatic.lastIndexOf("6304");
    let body = crcTagIdx > 0 ? cleanStatic.slice(0, crcTagIdx) : cleanStatic.slice(0, -4);

    // Ubah Point of Initiation Method: Statis (010211) -> Dinamis (010212)
    if (body.includes("010211")) {
      body = body.replace("010211", "010212");
    }

    // Sisipkan Tag 54 (Nominal Transaksi IDR) sebelum Tag 5802ID
    const amtStr = String(amount);
    const amtTag = `54${String(amtStr.length).padStart(2, "0")}${amtStr}`;

    const countryTagIdx = body.indexOf("5802ID");
    if (countryTagIdx !== -1) {
      // Hapus tag 54 lama bila sudah ada tepat sebelum 5802ID
      const prefix = body.slice(0, countryTagIdx).replace(/54\d{2}\d+$/, "");
      const suffix = body.slice(countryTagIdx);
      body = prefix + amtTag + suffix;
    } else {
      body = body + amtTag;
    }

    const withCrcTag = body + "6304";
    return withCrcTag + crc16CcittFalse(withCrcTag);
  }

  /* ==========================================================================
     3. ISO/IEC 18004 QR CODE ENCODER (Byte Mode, Error Correction Level M)
     Mendukung Versi 1 sampai Versi 15 (kapasitas hingga 412 byte — sangat cukup
     untuk seluruh payload QRIS Dinamis yang panjangnya ~210–250 byte).
     ========================================================================== */

  // Tabel spesifikasi EC Level M per Versi [totalCodewords, ecPerBlock, g1Count, g1Data, g2Count, g2Data]
  const QR_SPEC_M = {
    1:  [26,  10, 1, 16, 0, 0],
    2:  [44,  16, 1, 28, 0, 0],
    3:  [70,  26, 1, 44, 0, 0],
    4:  [100, 18, 2, 32, 0, 0],
    5:  [134, 24, 2, 43, 0, 0],
    6:  [172, 16, 4, 27, 0, 0],
    7:  [196, 18, 4, 31, 0, 0],
    8:  [242, 22, 2, 38, 2, 39],
    9:  [292, 22, 3, 36, 2, 37],
    10: [346, 26, 4, 43, 1, 44],
    11: [404, 30, 1, 50, 4, 51],
    12: [466, 22, 6, 36, 2, 37],
    13: [532, 22, 8, 37, 1, 38],
    14: [581, 24, 4, 40, 5, 41],
    15: [655, 24, 5, 41, 5, 42]
  };

  // Koordinat Alignment Pattern ISO/IEC 18004 (Versi 1–15)
  const ALIGN_POS = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50],
    11: [6, 30, 54],
    12: [6, 32, 58],
    13: [6, 34, 62],
    14: [6, 26, 46, 66],
    15: [6, 26, 48, 70]
  };

  // Tabel BCH(15,5) Format Info untuk EC Level M (00) + Mask 0..7 (sudah di-XOR 0x5412)
  const FORMAT_INFO_M = [
    0x5412, // Mask 0
    0x5125, // Mask 1
    0x5e7c, // Mask 2
    0x5b4b, // Mask 3
    0x45f9, // Mask 4
    0x40ce, // Mask 5
    0x4f97, // Mask 6
    0x4aa0  // Mask 7
  ];

  // Tabel Golay(18,6) Version Info untuk Versi 7..15
  const VERSION_INFO = {
    7: 0x07c94,
    8: 0x085bc,
    9: 0x09a99,
    10: 0x0a4d3,
    11: 0x0bbf6,
    12: 0x0c762,
    13: 0x0d847,
    14: 0x0e60d,
    15: 0x0f928
  };

  // Tabel GF(256) dengan polinomial primitif 0x11D untuk Reed-Solomon
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGaloisField() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(ecCount) {
    let poly = [1];
    for (let i = 0; i < ecCount; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      for (let j = 0; j < ecCount - 1; j++) {
        rem[j] = rem[j + 1] ^ gfMul(gen[j + 1], factor);
      }
      rem[ecCount - 1] = gfMul(gen[ecCount], factor);
    }
    return Array.from(rem);
  }

  function pickQrVersionM(byteLen) {
    for (let v = 1; v <= 15; v++) {
      const [, , g1c, g1d, g2c, g2d] = QR_SPEC_M[v];
      const totalDataBytes = g1c * g1d + g2c * g2d;
      const countBits = v <= 9 ? 8 : 16;
      const neededBits = 4 + countBits + byteLen * 8;
      if (neededBits <= totalDataBytes * 8) return v;
    }
    throw new Error("Payload terlalu panjang untuk QR Versi 1–15");
  }

  function buildCodewords(bytes, version) {
    const [, ecPerBlock, g1c, g1d, g2c, g2d] = QR_SPEC_M[version];
    const totalDataBytes = g1c * g1d + g2c * g2d;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    // Mode Indicator: Byte mode = 0100
    pushBits(0b0100, 4);
    // Character Count Indicator
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    // Data bytes
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    // Terminator (maks 4 bit nol)
    const maxBits = totalDataBytes * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    // Pad ke kelipatan 8 bit
    while (bits.length % 8 !== 0) bits.push(0);

    // Ubah ke byte + padding bergantian 0xEC & 0x11
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      data.push(b);
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (data.length < totalDataBytes) {
      data.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Bagi ke blok + hitung Reed-Solomon EC per blok
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1c; i++) {
      const blk = data.slice(offset, offset + g1d);
      offset += g1d;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
    }
    for (let i = 0; i < g2c; i++) {
      const blk = data.slice(offset, offset + g2d);
      offset += g2d;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
    }

    // Interleave data codewords + EC codewords
    const finalWords = [];
    const maxDataLen = Math.max(g1d, g2d);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) finalWords.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        finalWords.push(ecBlocks[b][i]);
      }
    }
    return finalWords;
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function scoreMatrix(mat) {
    const N = mat.length;
    let penalty = 0;

    // Rule 1: 5+ modul warna sama berurutan (baris & kolom)
    for (let r = 0; r < N; r++) {
      let runR = 1;
      let runC = 1;
      for (let c = 1; c < N; c++) {
        if (mat[r][c] === mat[r][c - 1]) {
          runR++;
          if (runR === 5) penalty += 3;
          else if (runR > 5) penalty += 1;
        } else {
          runR = 1;
        }
        if (mat[c][r] === mat[c - 1][r]) {
          runC++;
          if (runC === 5) penalty += 3;
          else if (runC > 5) penalty += 1;
        } else {
          runC = 1;
        }
      }
    }

    // Rule 2: Blok 2x2 warna sama
    for (let r = 0; r < N - 1; r++) {
      for (let c = 0; c < N - 1; c++) {
        const v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    // Rule 4: Keseimbangan modul gelap/terang
    let dark = 0;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) dark += mat[r][c];
    }
    const pct = (dark * 100) / (N * N);
    penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;

    return penalty;
  }

  function encodeQrMatrix(text) {
    const encoder = new TextEncoder();
    const bytes = Array.from(encoder.encode(String(text || "")));
    const version = pickQrVersionM(bytes.length);
    const N = version * 4 + 17;
    const codewords = buildCodewords(bytes, version);

    // Siapkan template function modules
    const base = Array.from({ length: N }, () => Array(N).fill(0));
    const isFunc = Array.from({ length: N }, () => Array(N).fill(false));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < N && c >= 0 && c < N) {
        base[r][c] = val ? 1 : 0;
        isFunc[r][c] = true;
      }
    };

    // 1. Finder patterns (7x7) + separator putih (1 modul)
    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= N || c < 0 || c >= N) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
          const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFunc(r, c, inOuter && (onBorder || inCenter));
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // 2. Alignment patterns (5x5)
    const centers = ALIGN_POS[version] || [];
    for (const ar of centers) {
      for (const ac of centers) {
        if (isFunc[ar][ac]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(ar + dr, ac + dc, dist !== 1);
          }
        }
      }
    }

    // 3. Timing patterns
    for (let i = 8; i < N - 8; i++) {
      if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
      if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
    }

    // 4. Reserve Format Info + Dark Module (4*V + 9, 8)
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setFunc(8, i, 0);
      if (!isFunc[i][8]) setFunc(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, N - 1 - i, 0);
      setFunc(N - 1 - i, 8, 0);
    }
    setFunc(N - 8, 8, 1); // Dark module wajib

    // 5. Version Info (Versi >= 7)
    if (version >= 7 && VERSION_INFO[version]) {
      const vBits = VERSION_INFO[version];
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = Math.floor(i / 3);
        const b = N - 11 + (i % 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // 6. Tempatkan bit data dalam urutan zig-zag
    const dataBits = [];
    for (const cw of codewords) {
      for (let i = 7; i >= 0; i--) dataBits.push((cw >> i) & 1);
    }

    const unmasked = base.map((row) => row.slice());
    let bitIdx = 0;
    let up = true;
    for (let col = N - 1; col >= 0; col -= 2) {
      if (col === 6) col = 5;
      for (let i = 0; i < N; i++) {
        const r = up ? N - 1 - i : i;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!isFunc[r][c]) {
            unmasked[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          }
        }
      }
      up = !up;
    }

    // 7. Evaluasi seluruh 8 Mask Pattern dan pilih penalti terendah
    let bestMat = null;
    let bestScore = Infinity;

    for (let m = 0; m < 8; m++) {
      const cand = unmasked.map((row, r) =>
        row.map((val, c) => (isFunc[r][c] ? val : val ^ (maskBit(m, r, c) ? 1 : 0)))
      );

      // Tulis 15-bit Format Info untuk mask m (EC Level M)
      const fmt = FORMAT_INFO_M[m];
      const topLeftCoords = [
        [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
        [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
      ];
      const otherCoords = [
        [N - 1, 8], [N - 2, 8], [N - 3, 8], [N - 4, 8], [N - 5, 8], [N - 6, 8], [N - 7, 8],
        [8, N - 8], [8, N - 7], [8, N - 6], [8, N - 5], [8, N - 4], [8, N - 3], [8, N - 2], [8, N - 1]
      ];
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> (14 - i)) & 1;
        cand[topLeftCoords[i][0]][topLeftCoords[i][1]] = bit;
        cand[otherCoords[i][0]][otherCoords[i][1]] = bit;
      }

      const sc = scoreMatrix(cand);
      if (sc < bestScore) {
        bestScore = sc;
        bestMat = cand;
      }
    }

    return bestMat;
  }

  /**
   * 4. Render Kartu QRIS Dinamis Beresolusi Tinggi ke Canvas & Kembalikan Data URL PNG
   */
  function renderDynamicQrisCard({
    staticPayload,
    amountRupiah,
    amountFormatted,
    merchantName = "DINTA - MERCANT, JATIASIH",
    nmid = "ID1026535844066",
    orderId = "#CLIPSI"
  }) {
    const dynamicPayload = buildDynamicQrisPayload(staticPayload, amountRupiah);
    if (!dynamicPayload) return null;

    const matrix = encodeQrMatrix(dynamicPayload);
    const N = matrix.length;

    const canvasW = 680;
    const canvasH = 880;
    const canvas = document.createElement("canvas");
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Latar kartu putih bersih + aksen bingkai QRIS
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Strip header atas merah Telkom / QRIS
    ctx.fillStyle = "#b01c22";
    ctx.fillRect(0, 0, canvasW, 18);

    // Aksen segitiga dekoratif khas QRIS di sisi kiri & kanan bawah
    ctx.fillStyle = "#b01c22";
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.lineTo(36, 206);
    ctx.lineTo(0, 242);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(canvasW, canvasH - 86);
    ctx.lineTo(canvasW - 110, canvasH);
    ctx.lineTo(canvasW, canvasH);
    ctx.closePath();
    ctx.fill();

    // Header Logo QRIS Resmi (Bersih tanpa badge "QRIS DINAMIS" yang mengganggu)
    ctx.fillStyle = "#111111";
    ctx.font = "900 34px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("QRIS", 42, 74);

    ctx.fillStyle = "#4b5563";
    ctx.font = "600 15px system-ui, -apple-system, sans-serif";
    ctx.fillText("QR Code Standar", 136, 57);
    ctx.fillText("Pembayaran Nasional", 136, 76);

    const drawPill = (x, y, w, h, r, bg) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fillStyle = bg;
      ctx.fill();
    };

    // Garis pemisah halus
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(42, 98);
    ctx.lineTo(canvasW - 42, 98);
    ctx.stroke();

    // Nama Merchant & NMID
    ctx.fillStyle = "#111111";
    ctx.font = "800 24px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(merchantName).toUpperCase(), canvasW / 2, 138);

    ctx.fillStyle = "#4b5563";
    ctx.font = "600 17px system-ui, -apple-system, sans-serif";
    ctx.fillText(`NMID: ${nmid}  ·  ${orderId}`, canvasW / 2, 166);

    // Kotak Nominal Otomatis
    drawPill(148, 184, canvasW - 296, 48, 24, "#fef2f2");
    ctx.strokeStyle = "#b01c22";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#b01c22";
    ctx.font = "800 24px system-ui, -apple-system, sans-serif";
    ctx.fillText(`NOMINAL: ${amountFormatted}`, canvasW / 2, 216);

    // Render Matriks QR Dinamis (Quiet Zone 4 modul di sekeliling agar 100% cepat discan)
    const quietModules = 4;
    const totalModules = N + quietModules * 2;
    const maxQrBox = 510;
    const modPx = Math.floor(maxQrBox / totalModules);
    const drawSize = modPx * totalModules;
    const startX = Math.floor((canvasW - drawSize) / 2);
    const startY = 248;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(startX, startY, drawSize, drawSize);

    ctx.fillStyle = "#000000";
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (matrix[r][c]) {
          ctx.fillRect(startX + (c + quietModules) * modPx, startY + (r + quietModules) * modPx, modPx, modPx);
        }
      }
    }

    // Keterangan Bawah
    const bottomY = startY + drawSize + 30;
    ctx.fillStyle = "#111111";
    ctx.font = "700 18px system-ui, -apple-system, sans-serif";
    ctx.fillText("SATU QRIS UNTUK SEMUA", canvasW / 2, bottomY);

    ctx.fillStyle = "#4b5563";
    ctx.font = "500 15px system-ui, -apple-system, sans-serif";
    ctx.fillText("Nominal terisi otomatis saat di-scan (GoPay, DANA, OVO, ShopeePay, M-Banking)", canvasW / 2, bottomY + 26);

    return {
      payload: dynamicPayload,
      dataUrl: canvas.toDataURL("image/png")
    };
  }

  const CLIPSI_LOGO_PDF = { width: 120, height: 237, jpegBase64: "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" };

  global.ClipsiQris = {
    logoPdf: CLIPSI_LOGO_PDF,
    crc16CcittFalse,
    buildDynamicQrisPayload,
    encodeQrMatrix,
    renderDynamicQrisCard
  };
})(typeof window !== "undefined" ? window : globalThis);
