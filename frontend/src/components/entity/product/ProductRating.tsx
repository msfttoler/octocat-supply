import { useTheme } from '../../../context/ThemeContext';

interface ProductRatingProps {
  value: number;
  onChange: (rating: number) => void;
}

export default function ProductRating({ value, onChange }: ProductRatingProps) {
  const { darkMode } = useTheme();

  return (
    <fieldset className={`mt-6 border-t pt-6 ${darkMode ? 'border-gray-700 text-light' : 'border-gray-200 text-gray-800'}`}>
      <legend className="float-left w-full text-lg font-semibold">Your review</legend>
      <p className={`clear-both pt-1 pb-4 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Tap a star to rate this product.
      </p>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`Rate ${star} out of 5 stars`}
            aria-pressed={value === star}
            onClick={() => onChange(star)}
            className={`flex h-12 w-12 items-center justify-center rounded-lg border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 ${
              star <= value
                ? darkMode
                  ? 'border-red-400 bg-red-950 text-red-400 hover:bg-red-900'
                  : 'border-red-700 bg-red-50 text-red-700 hover:bg-red-100'
                : darkMode
                  ? 'border-gray-500 text-gray-300 hover:border-red-400 hover:text-red-400'
                  : 'border-gray-500 text-gray-600 hover:border-red-700 hover:text-red-700'
            }`}
          >
            <svg
              aria-hidden="true"
              className="h-7 w-7"
              viewBox="0 0 24 24"
              fill={star <= value ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            >
              <path d="m12 3 2.78 5.63L21 9.54l-4.5 4.39 1.06 6.2L12 17.2l-5.56 2.93 1.06-6.2L3 9.54l6.22-.91L12 3Z" />
            </svg>
          </button>
        ))}
      </div>
      <p role="status" className="mt-3 font-medium">
        {value ? `Your rating: ${value} out of 5 stars` : 'Choose 1 to 5 stars'}
      </p>
      <p className={`mt-1 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Kept while browsing this catalog. Not submitted or saved permanently.
      </p>
    </fieldset>
  );
}
