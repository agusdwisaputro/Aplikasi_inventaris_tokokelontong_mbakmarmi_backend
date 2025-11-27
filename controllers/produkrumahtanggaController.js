import { Sequelize } from "sequelize";
import produkrumahtangga from "../model/produkrumahtangga.js";
import suplier from "../model/suplier.js";
import axios from "axios";
import PDFDocument from "pdfkit";
import FormData from "form-data";
import dayjs from "dayjs";
import pdfTable from "pdfkit-table"; // Tambahan ini

// Ganti ini dengan milikmu (idealnya taruh di .env)
const TELEGRAM_TOKEN = "8449992891:AAFpX4sesgq3WXO5xt5qJiHz_2_yac0BvoI";
const TELEGRAM_CHAT_ID = -4803955191;

// Ambil semua besi beton
export const getProdukrumahtanggas = async (req, res, next) => {
  try {
    const response = await produkrumahtangga.findAll({
      include: { model: suplier, attributes: ["id", "nama"] },
    });
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

// Ambil 1 data by ID
export const getProdukrumahtangga = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const response = await produkrumahtangga.findOne({
      where: { id: userId },
      include: { model: suplier, attributes: ["id", "nama"] },
    });

    if (!response) return res.status(404).json({ message: "Barang tidak ditemukan" });
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

// Tambah data
export const postProdukrumahtangga = async (req, res, next) => {
  try {
    const { namabarang, ukuran, jumlahbarang, harga, suplierId } = req.body;

    if (!namabarang || !ukuran || !jumlahbarang || !harga || !suplierId)
      return res.status(400).json({ message: "Data tidak komplit!" });

    const newItem = await produkrumahtangga.create({
      namabarang,
      ukuran,
      jumlahbarang,
      harga,
      suplierId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const suplierData = await suplier.findByPk(suplierId);

    const pesan = `🧱 *Barang produkrumahtangga Ditambahkan:*
📌 *Nama:* ${namabarang}
📐 *Ukuran:* ${ukuran}
📦 *Jumlah:* ${jumlahbarang}
💰 *Harga:* Rp ${harga}
🏢 *Suplier:* ${suplierData?.nama || "-"}`;

    await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      chat_id: TELEGRAM_CHAT_ID,
      text: pesan,
      parse_mode: "Markdown",
    });

    res.status(201).json(newItem);
  } catch (error) {
    console.error("Gagal kirim notifikasi Telegram:", error.response?.data || error.message);
    next(error);
  }
};

// Edit data
export const patchProdukrumahtangga = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const { namabarang, ukuran, jumlahbarang, harga, suplierId } = req.body;

    const exist = await produkrumahtangga.findOne({ where: { id: userId } });
    if (!exist) return res.status(404).json({ message: `Barang dengan id=${userId} tidak ada` });

    await produkrumahtangga.update(
      {
        namabarang: namabarang || exist.namabarang,
        ukuran: ukuran || exist.ukuran,
        jumlahbarang: jumlahbarang || exist.jumlahbarang,
        harga: harga || exist.harga,
        suplierId: suplierId || exist.suplierId,
      },
      { where: { id: userId } }
    );

    const suplierData = await suplier.findByPk(suplierId || exist.suplierId);

    const pesan = `✏️ *Barang produkrumahtangga Diperbarui:*
📌 *Nama:* ${namabarang || exist.namabarang}
📐 *Ukuran:* ${ukuran || exist.ukuran}
📦 *Jumlah:* ${jumlahbarang || exist.jumlahbarang}
💰 *Harga:* Rp ${harga || exist.harga}
🏢 *Suplier:* ${suplierData?.nama || "-"}`;

    await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      chat_id: TELEGRAM_CHAT_ID,
      text: pesan,
      parse_mode: "Markdown",
    });

    res.status(200).json({ message: "Sukses mengupdate barang" });
  } catch (error) {
    console.error("❌ Gagal kirim notifikasi Telegram:", error.response?.data || error.message);
    next(error);
  }
};

// Hapus data
export const deleteProdukrumahtangga = async (req, res, next) => {
  try {
    const userId = Number(req.params.id);
    const exist = await produkrumahtangga.findOne({ where: { id: userId } });

    if (!exist) return res.status(404).json({ message: "Barang tidak ditemukan" });

    const { namabarang, ukuran, jumlahbarang, harga } = exist;

    await produkrumahtangga.destroy({ where: { id: userId } });

    const pesan = `🗑️ *Barang produkrumahtangga Dihapus:*
📌 *Nama:* ${namabarang}
📐 *Ukuran:* ${ukuran}
📦 *Jumlah:* ${jumlahbarang}
💰 *Harga:* Rp ${harga}`;

    await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      chat_id: TELEGRAM_CHAT_ID,
      text: pesan,
      parse_mode: "Markdown",
    });

    res.status(200).json({ message: `Sukses menghapus barang ${namabarang}` });
  } catch (error) {
    console.error("❌ Gagal kirim notifikasi Telegram:", error.response?.data || error.message);
    next(error);
  }
};

// Hitung total asset
export const getTotalAssetKeseluruhan = async (req, res, next) => {
  try {
    const produkrumahtanggas = await produkrumahtangga.findAll();

    if (!produkrumahtanggas.length)
      return res.status(404).json({ message: "Tidak ada barang dalam database" });

    const totalAsset = produkrumahtanggas.reduce(
      (acc, item) => acc + (item.dataValues.totalharga || 0),
      0
    );

    res.status(200).json({
      items: produkrumahtangga,
      totalAsset,
    });
  } catch (error) {
    next(error);
  }
};
export const exportProdukrumahtanggaToPDF = async (req, res, next) => {
  try {
    const produkrumahtanggas = await produkrumahtangga.findAll({ include: { model: suplier } });
    if (!produkrumahtanggas.length) return res.status(404).json({ message: "Data kosong" });

    const doc = new PDFDocument({ size: "A4", margin: 40 });
    const buffers = [];
    doc.on("data", buffers.push.bind(buffers));
    doc.on("end", async () => {
      try {
        const pdfData = Buffer.concat(buffers);
        const form = new FormData();
        form.append("chat_id", TELEGRAM_CHAT_ID);
        form.append("caption", "Laporan Data produk rumah tangga (PDF)");
        form.append("document", pdfData, {
          filename: "laporan_data_produk_rumah_tangga.pdf",
          contentType: "application/pdf",
        });
        await axios.post(
          `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendDocument`,
          form,
          { headers: form.getHeaders() }
        );
        res.status(200).json({ message: "PDF berhasil dikirim ke Telegram" });
      } catch (e) {
        next(e);
      }
    });

    // Header dokumen
    doc.font("Helvetica-Bold").fontSize(18).text("LAPORAN DATA BARANG PRODUK RUMAH TANGGA", { align: "center" });
        doc.font("Helvetica-Bold").fontSize(18).text("TOKO KLONTONG MBAK MARMI ", { align: "center" });
    doc.moveDown(0.4);
    doc.font("Helvetica").fontSize(12).text(`Tanggal: ${dayjs().format("DD/MM/YYYY HH:mm")}`, { align: "center" });
    doc.moveDown(1);

    // Grid kolom (lebar total 515pt)
    const startX = doc.page.margins.left; // 40
    const tableWidth = 515;
    const endX = startX + tableWidth;

    // Lebar tiap kolom (jumlah = 515) + gap 8pt antara Total-Suplier
    const wNo = 24;
    const wNama = 160;
    const wUkuran = 50;
    const wJumlah = 45;
    const wHarga = 70;
    const wTotal = 95;
    const gapTS = 8;
    const wSuplier = 63;

    // Posisi X
    const xNo = startX;
    const xNama = xNo + wNo;
    const xUkuran = xNama + wNama;
    const xJumlah = xUkuran + wUkuran;
    const xHarga = xJumlah + wJumlah;
    const xTotal = xHarga + wHarga;
    const xSuplier = xTotal + wTotal + gapTS;

    // Header kolom
    let y = doc.y;
    doc.font("Helvetica-Bold").fontSize(12);
    doc.text("No", xNo, y, { width: wNo, align: "left" });
    doc.text("Nama Barang", xNama, y, { width: wNama, align: "left" });
    doc.text("Ukuran", xUkuran, y, { width: wUkuran, align: "left" });
    doc.text("Jumlah", xJumlah, y, { width: wJumlah, align: "right" });
    doc.text("Harga", xHarga, y, { width: wHarga, align: "right" });
    doc.text("Total", xTotal, y, { width: wTotal, align: "right" });
    doc.text("Suplier", xSuplier, y, { width: wSuplier, align: "left" });

    y += 16;
    doc.lineWidth(0.5).moveTo(startX, y).lineTo(endX, y).stroke();
    y += 6;

    // Body
    doc.font("Helvetica").fontSize(11);
    let totalKeseluruhan = 0;

    const ensurePage = (rowHeight) => {
      const bottom = doc.page.height - doc.page.margins.bottom;
      if (y + rowHeight > bottom) {
        doc.addPage();
        y = doc.page.margins.top;

        // redraw header di halaman baru
        doc.font("Helvetica-Bold").fontSize(12);
        doc.text("No", xNo, y, { width: wNo, align: "left" });
        doc.text("Nama Barang", xNama, y, { width: wNama, align: "left" });
        doc.text("Ukuran", xUkuran, y, { width: wUkuran, align: "left" });
        doc.text("Jumlah", xJumlah, y, { width: wJumlah, align: "right" });
        doc.text("Harga", xHarga, y, { width: wHarga, align: "right" });
        doc.text("Total", xTotal, y, { width: wTotal, align: "right" });
        doc.text("Suplier", xSuplier, y, { width: wSuplier, align: "left" });

        y += 16;
        doc.lineWidth(0.5).moveTo(startX, y).lineTo(endX, y).stroke();
        y += 6;

        doc.font("Helvetica").fontSize(11);
      }
    };

    produkrumahtanggas.forEach((item, idx) => {
      const harga = Number(item.harga) || 0;
      const qty = Number(item.jumlahbarang) || 0;
      const total = qty * harga;
      totalKeseluruhan += total;

      // tinggi baris dinamis (nama/suplier bisa wrap)
      const hNama = doc.heightOfString(String(item.namabarang || "-"), { width: wNama });
      const hSup  = doc.heightOfString(String(item.suplier?.nama || "-"), { width: wSuplier });
      const rowHeight = Math.max(16, hNama, hSup) + 4;

      ensurePage(rowHeight);

      doc.text(String(idx + 1), xNo, y, { width: wNo, align: "left" });
      doc.text(String(item.namabarang || "-"), xNama, y, { width: wNama, align: "left" });
      doc.text(String(item.ukuran || "-"), xUkuran, y, { width: wUkuran, align: "left" });
      doc.text(qty.toLocaleString("id-ID"), xJumlah, y, { width: wJumlah, align: "right" });
      doc.text(`Rp ${harga.toLocaleString("id-ID")}`, xHarga, y, { width: wHarga, align: "right" });
      doc.text(`Rp ${total.toLocaleString("id-ID")}`, xTotal, y, { width: wTotal, align: "right" });
      doc.text(String(item.suplier?.nama || "-"), xSuplier, y, { width: wSuplier, align: "left" });

      y += rowHeight;
    });

    // Total keseluruhan (rata kanan di lebar tabel)
    y += 8;
    doc.font("Helvetica-Bold").fontSize(12).text(
      `Total Keseluruhan Aset: Rp ${totalKeseluruhan.toLocaleString("id-ID")}`,
      startX,
      y,
      { width: tableWidth, align: "right" }
    );

    doc.end();
  } catch (err) {
    console.error("Gagal export PDF:", err);
    next(err);
  }
};