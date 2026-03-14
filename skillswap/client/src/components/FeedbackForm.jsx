import { useState } from 'react';

const FeedbackForm = ({ swapId, toUserId, onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ swapId, toUserId, rating: Number(rating), comment });
    setComment('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-2 rounded border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center gap-2">
        <label htmlFor={`rating-${swapId}`} className="text-sm font-medium">
          Rating
        </label>
        <input
          id={`rating-${swapId}`}
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(event) => setRating(event.target.value)}
          className="w-16 rounded border border-slate-300 px-2 py-1"
        />
      </div>
      <textarea
        placeholder="Share your experience"
        value={comment}
        onChange={(event) => setComment(event.target.value)}
        className="mt-2 w-full rounded border border-slate-300 p-2"
      />
      <button type="submit" className="mt-2 rounded bg-brand-500 px-3 py-1.5 text-sm text-white">
        Submit Feedback
      </button>
    </form>
  );
};

export default FeedbackForm;
