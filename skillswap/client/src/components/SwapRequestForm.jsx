import { useState } from 'react';

const SwapRequestForm = ({ targetUser, onSubmit, onClose }) => {
  const [form, setForm] = useState({ skillOffered: '', skillRequested: '', message: '' });

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, receiverId: targetUser._id });
  };

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <h3 className="text-lg font-semibold">Request a swap with {targetUser.name}</h3>
        <div className="mt-4 space-y-3">
          <input
            required
            placeholder="Skill you offer"
            className="w-full rounded border border-slate-300 p-2"
            value={form.skillOffered}
            onChange={(event) => setForm((prev) => ({ ...prev, skillOffered: event.target.value }))}
          />
          <input
            required
            placeholder="Skill you want"
            className="w-full rounded border border-slate-300 p-2"
            value={form.skillRequested}
            onChange={(event) => setForm((prev) => ({ ...prev, skillRequested: event.target.value }))}
          />
          <textarea
            placeholder="Optional message"
            className="w-full rounded border border-slate-300 p-2"
            rows={3}
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded bg-slate-100 px-3 py-2">
            Cancel
          </button>
          <button type="submit" className="rounded bg-brand-500 px-3 py-2 text-white">
            Send Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default SwapRequestForm;
