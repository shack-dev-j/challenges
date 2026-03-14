import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const parseSkills = (skills) => skills.join(', ');

const ProfilePage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get(`/users/${id}`).then(({ data }) => {
      setProfile(data);
    });
    api.get(`/feedback/${id}`).then(({ data }) => setFeedback(data));
  }, [id]);

  const saveProfile = async () => {
    try {
      const payload = {
        ...profile,
        skillsOffered: profile.skillsOfferedText.split(',').map((item) => item.trim()).filter(Boolean),
        skillsWanted: profile.skillsWantedText.split(',').map((item) => item.trim()).filter(Boolean)
      };
      delete payload.skillsOfferedText;
      delete payload.skillsWantedText;

      const { data } = await api.put(`/users/${id}`, payload);
      setProfile({
        ...data,
        skillsOfferedText: parseSkills(data.skillsOffered || []),
        skillsWantedText: parseSkills(data.skillsWanted || [])
      });
      setStatus('Profile updated.');
      setIsEditing(false);
    } catch (error) {
      setStatus(error.response?.data?.message || 'Failed to update profile');
    }
  };

  if (!profile) return <p>Loading profile...</p>;

  const canEdit = user?.id === id;
  const normalizedProfile = {
    ...profile,
    skillsOfferedText: profile.skillsOfferedText ?? parseSkills(profile.skillsOffered || []),
    skillsWantedText: profile.skillsWantedText ?? parseSkills(profile.skillsWanted || [])
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="rounded-xl bg-white p-6 shadow">
        <h1 className="text-2xl font-bold">{profile.name}</h1>
        <p className="mt-1 text-slate-600">{profile.location || 'No location set'}</p>
        {status && <p className="mt-2 text-sm text-brand-600">{status}</p>}

        {isEditing ? (
          <div className="mt-4 space-y-3">
            <textarea className="w-full rounded border p-2" rows={3} value={normalizedProfile.bio || ''} onChange={(e) => setProfile({ ...normalizedProfile, bio: e.target.value })} />
            <input className="w-full rounded border p-2" value={normalizedProfile.location || ''} onChange={(e) => setProfile({ ...normalizedProfile, location: e.target.value })} placeholder="Location" />
            <input className="w-full rounded border p-2" value={normalizedProfile.availability || ''} onChange={(e) => setProfile({ ...normalizedProfile, availability: e.target.value })} placeholder="Availability" />
            <input className="w-full rounded border p-2" value={normalizedProfile.skillsOfferedText} onChange={(e) => setProfile({ ...normalizedProfile, skillsOfferedText: e.target.value })} placeholder="Skills offered (comma separated)" />
            <input className="w-full rounded border p-2" value={normalizedProfile.skillsWantedText} onChange={(e) => setProfile({ ...normalizedProfile, skillsWantedText: e.target.value })} placeholder="Skills wanted (comma separated)" />
            <button onClick={saveProfile} className="rounded bg-brand-500 px-4 py-2 text-white">
              Save Profile
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p>{profile.bio || 'No bio yet.'}</p>
            <p><strong>Availability:</strong> {profile.availability || 'Not specified'}</p>
            <p><strong>Skills Offered:</strong> {(profile.skillsOffered || []).join(', ') || 'None'}</p>
            <p><strong>Skills Wanted:</strong> {(profile.skillsWanted || []).join(', ') || 'None'}</p>
            {canEdit && (
              <button onClick={() => setIsEditing(true)} className="rounded bg-slate-200 px-4 py-2">
                Edit Profile
              </button>
            )}
          </div>
        )}
      </div>

      <aside className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold">Feedback</h2>
        <div className="mt-3 space-y-3">
          {feedback.length === 0 ? (
            <p className="text-sm text-slate-500">No feedback yet.</p>
          ) : (
            feedback.map((entry) => (
              <article key={entry._id} className="rounded border border-slate-200 p-3 text-sm">
                <p className="font-semibold">{entry.fromUserId?.name || 'Student'}</p>
                <p>⭐ {entry.rating}/5</p>
                <p className="text-slate-600">{entry.comment || 'No comment.'}</p>
              </article>
            ))
          )}
        </div>
      </aside>
    </section>
  );
};

export default ProfilePage;
