const UserCard = ({ user, onRequestSwap }) => (
  <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
    <h3 className="text-lg font-semibold">{user.name}</h3>
    <p className="mt-1 text-sm text-slate-600">{user.location || 'Location not set'}</p>
    <div className="mt-3 space-y-2 text-sm">
      <p>
        <span className="font-semibold">Offers:</span> {user.skillsOffered?.join(', ') || 'No skills listed'}
      </p>
      <p>
        <span className="font-semibold">Wants:</span> {user.skillsWanted?.join(', ') || 'No skills listed'}
      </p>
    </div>
    <button
      onClick={() => onRequestSwap(user)}
      className="mt-4 w-full rounded bg-brand-500 px-4 py-2 text-white hover:bg-brand-600"
    >
      Request Swap
    </button>
  </article>
);

export default UserCard;
