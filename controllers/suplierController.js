import Suplier from "../model/suplier.js";

// Get all supliers
export const getSupliers = async (req, res) => {
  try {
    const supliers = await Suplier.findAll();
    res.status(200).json(supliers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get suplier by ID
export const getSuplierById = async (req, res) => {
  try {
    const suplier = await Suplier.findByPk(req.params.id);
    if (!suplier) return res.status(404).json({ message: "Suplier tidak ditemukan" });
    res.status(200).json(suplier);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new suplier
export const createSuplier = async (req, res) => {
  const { nama, telepon, alamat } = req.body;
  try {
    const newSuplier = await Suplier.create({ nama, telepon, alamat });
    res.status(201).json(newSuplier);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// Update suplier
export const updateSuplier = async (req, res) => {
  const { nama, telepon, alamat } = req.body;
  try {
    const suplier = await Suplier.findByPk(req.params.id);
    if (!suplier) return res.status(404).json({ message: "Suplier tidak ditemukan" });

    suplier.nama = nama;
    suplier.telepon = telepon;
    suplier.alamat = alamat;
    await suplier.save();

    res.status(200).json(suplier);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// Delete suplier
export const deleteSuplier = async (req, res) => {
  try {
    const suplier = await Suplier.findByPk(req.params.id);
    if (!suplier) return res.status(404).json({ message: "Suplier tidak ditemukan" });

    await suplier.destroy();
    res.status(200).json({ message: "Suplier berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
