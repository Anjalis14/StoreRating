import Store from "../models/Store.js";
import Rating from "../models/Rating.js";

export const createStore = async (req, res) => {
  try {
    const { name, description } = req.body;
    const store = await Store.create({ name, description, owner: req.user.id });
    res.status(201).json(store);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getStores = async (req, res) => {
  try {
    const { q = "", minStars } = req.query;
    const filter = { name: { $regex: q, $options: "i" } };
    if (minStars) filter.averageRating = { $gte: Number(minStars) };
    const stores = await Store.find(filter).sort({ averageRating: -1, createdAt: -1 });
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteStore = async (req, res) => {
  try {
    const { id } = req.params;
    const store = await Store.findById(id);
    if (!store) return res.status(404).json({ message: "Store not found" });
    const isOwner = store.owner.toString() === req.user.id;
    const isAdmin = req.user.role === "admin";
    if (!isOwner && !isAdmin) return res.status(403).json({ message: "Forbidden" });
    await Rating.deleteMany({ store: store._id });
    await store.deleteOne();
    res.json({ message: "Store deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
