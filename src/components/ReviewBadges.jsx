const REVIEWS = [
  { platform: "Facebook", rating: "4.8", detail: "Star Review Rating", style: "facebook" },
  { platform: "Justdial", rating: "4.9", detail: "Star Review Rating", style: "justdial" },
  { platform: "Google", rating: "4.9", detail: "Reviews", style: "google" },
];

export default function ReviewBadges() {
  return (
    <ul className="review-badges" aria-label="Customer review platforms">
      {REVIEWS.map(({ platform, rating, detail, style }) => (
        <li key={platform} className={`review-item review-item--${style}`}>
          <div className="review-brand" aria-label={platform}>
            {style === "facebook" ? (
              <span className="review-facebook-mark">facebook.</span>
            ) : style === "google" ? (
              <>
                <span className="review-google-mark" aria-hidden="true">G</span>
                <span className="review-google-word">Google</span>
              </>
            ) : (
              <span className="review-justdial-mark" aria-hidden="true">
                <span>Just</span><span>dial</span>
              </span>
            )}
          </div>
          <div className="review-rating-line">
            <span className="review-rating">{rating}</span>
            <span className="review-stars" aria-label={`${rating} out of 5 stars`}>★★★★★</span>
          </div>
          <span className="review-detail">{detail}</span>
        </li>
      ))}
    </ul>
  );
}
