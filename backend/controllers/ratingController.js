import Rating from "../models/Rating.js";
import Store from "../models/Store.js";

const recomputeStoreAverages = async (storeId) => {
  const agg = await Rating.aggregate([
    { $match: { store: storeId } },
    { $group: { _id: "$store", avg: { $avg: "$stars" }, count: { $sum: 1 } } }
  ]);
  const averageRating = agg[0]?.avg || 0;
  const ratingsCount = agg[0]?.count || 0;
  await Store.findByIdAndUpdate(storeId, { averageRating, ratingsCount });
};

export const addOrUpdateRating = async (req, res) => {
  try {
    const { storeId, stars, comment } = req.body;
    if (!storeId || !stars) return res.status(400).json({ message: "storeId and stars are required" });
    let rating = await Rating.findOne({ store: storeId, user: req.user.id });
    if (rating) {
      rating.stars = stars;
      rating.comment = comment || rating.comment;
      await rating.save();
    } else {
      rating = await Rating.create({ store: storeId, user: req.user.id, stars, comment });
    }
    await recomputeStoreAverages(rating.store);
    res.status(201).json(rating);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "You already rated this store" });
    res.status(400).json({ message: err.message });
  }
};

export const getRatingsForStore = async (req, res) => {
  try {
    const { storeId } = req.params;
    const ratings = await Rating.find({ store: storeId }).populate("user", "name role");
    res.json(ratings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
