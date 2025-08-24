import User from "../models/User.js";
import Store from "../models/Store.js";
import Rating from "../models/Rating.js";

export const listUsers = async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user) return res.status(404).json({ message: "User not found" });
  const stores = await Store.find({ owner: user._id });
  const storeIds = stores.map(s => s._id);
  await Rating.deleteMany({ $or: [{ user: user._id }, { store: { $in: storeIds } }] });
  await Store.deleteMany({ owner: user._id });
  await user.deleteOne();
  res.json({ message: "User and related data deleted" });
};

export const listStores = async (req, res) => {
  const stores = await Store.find().populate("owner", "name email role").sort({ createdAt: -1 });
  res.json(stores);
};
