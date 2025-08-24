import RatingStars from "./RatingStars.jsx";

export default function StoreCard({ store, onRate }) {
  return (
    <div className="p-4 rounded-2xl border bg-white shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-lg">{store.name}</h3>
          <p className="text-sm text-gray-600">{store.description}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Avg</div>
          <div className="font-semibold">{store.averageRating?.toFixed(1) ?? "0.0"}</div>
          <div className="text-xs text-gray-400">{store.ratingsCount || 0} ratings</div>
        </div>
      </div>

      {onRate && (
        <div className="mt-3">
          <div className="text-sm text-gray-700 mb-1">Your rating:</div>
          <RatingStars onChange={(n) => onRate(n)} />
        </div>
      )}
    </div>
  );
}
