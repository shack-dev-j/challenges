import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import FeedbackForm from '../components/FeedbackForm';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const DashboardPage = () => {
  const [swaps, setSwaps] = useState([]);
  const [status, setStatus] = useState('');
  const { user } = useAuth();

  const fetchSwaps = async () => {
    const { data } = await api.get('/swaps');
    setSwaps(data);
  };

  useEffect(() => {
    fetchSwaps();
  }, []);

  const grouped = useMemo(
    () => ({
      incoming: swaps.filter((swap) => swap.receiverId._id === user.id && swap.status === 'pending'),
      sent: swaps.filter((swap) => swap.senderId._id === user.id),
      accepted: swaps.filter((swap) => swap.status === 'accepted'),
      completed: swaps.filter((swap) => swap.status === 'completed')
    }),
    [swaps, user.id]
  );

  const updateStatus = async (swapId, nextStatus) => {
    try {
      await api.put(`/swaps/${swapId}`, { status: nextStatus });
      setStatus(`Swap ${nextStatus}.`);
      fetchSwaps();
    } catch (error) {
      setStatus(error.response?.data?.message || 'Could not update swap status.');
    }
  };

  const leaveFeedback = async (payload) => {
    try {
      await api.post('/feedback', payload);
      setStatus('Feedback submitted.');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Failed to submit feedback.');
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Link to="/requests" className="rounded bg-brand-500 px-4 py-2 text-sm text-white">
          Manage Requests
        </Link>
      </div>
      {status && <p className="mt-3 text-sm text-brand-600">{status}</p>}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {[
          ['Incoming Requests', grouped.incoming],
          ['Sent Requests', grouped.sent],
          ['Accepted Swaps', grouped.accepted],
          ['Completed Swaps', grouped.completed]
        ].map(([title, collection]) => (
          <section key={title} className="rounded-xl bg-white p-5 shadow">
            <h2 className="text-lg font-semibold">{title}</h2>
            <div className="mt-3 space-y-3">
              {collection.length === 0 ? (
                <p className="text-sm text-slate-500">No items</p>
              ) : (
                collection.map((swap) => {
                  const partner = swap.senderId._id === user.id ? swap.receiverId : swap.senderId;
                  return (
                    <article key={swap._id} className="rounded border border-slate-200 p-3 text-sm">
                      <p className="font-semibold">{partner?.name}</p>
                      <p>Offer: {swap.skillOffered}</p>
                      <p>Request: {swap.skillRequested}</p>
                      <p>Status: {swap.status}</p>

                      {title === 'Incoming Requests' && (
                        <div className="mt-2 flex gap-2">
                          <button onClick={() => updateStatus(swap._id, 'accepted')} className="rounded bg-emerald-600 px-2 py-1 text-white">
                            Accept
                          </button>
                          <button onClick={() => updateStatus(swap._id, 'rejected')} className="rounded bg-red-600 px-2 py-1 text-white">
                            Reject
                          </button>
                        </div>
                      )}

                      {swap.status === 'accepted' && (
                        <button onClick={() => updateStatus(swap._id, 'completed')} className="mt-2 rounded bg-brand-500 px-2 py-1 text-white">
                          Mark Completed
                        </button>
                      )}

                      {swap.status === 'completed' && (
                        <FeedbackForm
                          swapId={swap._id}
                          toUserId={partner?._id}
                          onSubmit={leaveFeedback}
                        />
                      )}
                    </article>
                  );
                })
              )}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
};

export default DashboardPage;
