import { useEffect, useState } from 'react';
import SwapRequestForm from '../components/SwapRequestForm';
import UserCard from '../components/UserCard';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const BrowseSkillsPage = () => {
  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [q, setQ] = useState('');
  const [skill, setSkill] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [status, setStatus] = useState('');
  const { user } = useAuth();

  const fetchUsers = async () => {
    const { data } = await api.get('/users', { params: { q, skill } });
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
    api.get('/skills').then(({ data }) => setSkills(data));
  }, []);

  const applyFilters = async () => {
    await fetchUsers();
  };

  const submitSwapRequest = async (payload) => {
    if (!user) {
      setStatus('Please log in to request swaps.');
      return;
    }
    try {
      await api.post('/swaps', payload);
      setStatus('Swap request sent successfully.');
      setSelectedUser(null);
    } catch (error) {
      setStatus(error.response?.data?.message || 'Failed to send swap request.');
    }
  };

  return (
    <section>
      <h1 className="text-3xl font-bold">Browse Students</h1>
      <p className="mt-2 text-slate-600">Discover students who can teach what you want to learn.</p>

      <div className="mt-6 grid gap-3 rounded-xl bg-white p-4 shadow sm:grid-cols-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by keyword" className="rounded border p-2" />
        <select value={skill} onChange={(e) => setSkill(e.target.value)} className="rounded border p-2">
          <option value="">All skills</option>
          {skills.map((entry) => (
            <option key={entry} value={entry}>
              {entry}
            </option>
          ))}
        </select>
        <button onClick={applyFilters} className="rounded bg-brand-500 px-4 py-2 text-white">
          Filter
        </button>
      </div>

      {status && <p className="mt-3 text-sm text-brand-600">{status}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((entry) => (
          <UserCard key={entry._id} user={entry} onRequestSwap={setSelectedUser} />
        ))}
      </div>

      {selectedUser && (
        <SwapRequestForm targetUser={selectedUser} onSubmit={submitSwapRequest} onClose={() => setSelectedUser(null)} />
      )}
    </section>
  );
};

export default BrowseSkillsPage;
