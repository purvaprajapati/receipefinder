import { useState } from 'react';
import { FiStar } from 'react-icons/fi';
import { FaStar, FaRegStar as FaStarOutline } from 'react-icons/fa';

export default function StarRating({ rating = 0, size = 16, onChange = null }) {
  const [hoverRating, setHoverRating] = useState(null);

  const handleClick = (value) => {
    if (onChange) {
      onChange(value);
    }
  };

  const handleMouseEnter = (value) => {
    if (onChange) {
      setHoverRating(value);
    }
  };

  const handleMouseLeave = () => {
    if (onChange) {
      setHoverRating(null);
    }
  };

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = hoverRating !== null ? star <= hoverRating : star <= rating;
        return (
          <button
            key={star}
            type="button"
            disabled={!onChange}
            onClick={() => handleClick(star)}
            onMouseEnter={() => handleMouseEnter(star)}
            onMouseLeave={handleMouseLeave}
            className={`${onChange ? 'cursor-pointer hover:scale-110 transition-transform' : 'pointer-events-none'}`}
            style={{ fontSize: `${size}px` }}
          >
            {isFilled ? (
              <FaStar className="text-amber-400" />
            ) : (
              <FaStar className="text-gray-200 dark:text-zinc-750" />
            )}
          </button>
        );
      })}
    </div>
  );
}
