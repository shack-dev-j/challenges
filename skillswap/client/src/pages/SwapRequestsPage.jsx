import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const SwapRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState('');
  const { user } = useAuth();

  const fetchData = async () => {
    const { data } = await api.get('/swaps');
    setRequests(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (swapId, nextStatus) => {
    try {
      await api.put(`/swaps/${swapId}`, { status: nextStatus });
      setStatus(`Request ${nextStatus}`);
      fetchData();
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not update request.');
    }
  };

  return (
    <section>
      <h1 className="text-3xl font-bold">Swap Requests</h1>
      {status && <p className="mt-2 text-sm text-brand-600">{status}</p>}
      <div className="mt-5 space-y-3">
        {requests.map((request) => {
          const isReceiver = request.receiverId._id === user.id;
          return (
            <article key={request._id} className="rounded-xl bg-white p-4 shadow">
              <p className="font-semibold">
                {request.senderId.name} → {request.receiverId.name}
              </p>
              <p className="text-sm text-slate-600">{request.message || 'No message'}</p>
              <p className="text-sm">{request.skillOffered} ↔ {request.skillRequested}</p>
              <p className="mt-1 text-sm">Status: {request.status}</p>
              {isReceiver && request.status === 'pending' && (
                <div className="mt-2 flex gap-2">
                  <button onClick={() => updateStatus(request._id, 'accepted')} className="rounded bg-emerald-600 px-3 py-1 text-sm text-white">Accept</button>
                  <button onClick={() => updateStatus(request._id, 'rejected')} className="rounded bg-red-600 px-3 py-1 text-sm text-white">Reject</button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default SwapRequestsPage;
