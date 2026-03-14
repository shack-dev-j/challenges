import { Link } from 'react-router-dom';

const HomePage = () => (
  <div className="space-y-14">
    <section className="rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-500 p-10 text-white shadow-lg">
      <h1 className="text-4xl font-bold">Swap skills. Build confidence. Grow together.</h1>
      <p className="mt-4 max-w-2xl text-lg text-indigo-100">
        SkillSwap helps students exchange knowledge for free. Teach what you know and learn what you need.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/register" className="rounded bg-white px-5 py-2 font-semibold text-brand-600">
          Join SkillSwap
        </Link>
        <Link to="/browse" className="rounded border border-white px-5 py-2 font-semibold">
          Browse Students
        </Link>
      </div>
    </section>

    <section className="grid gap-4 md:grid-cols-3">
      {[
        ['1. Create your profile', 'Tell students what you can teach and what you want to learn.'],
        ['2. Find your match', 'Search students by skill, location, or learning goals.'],
        ['3. Swap and review', 'Schedule sessions, complete swaps, and leave feedback.']
      ].map(([title, body]) => (
        <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-2 text-sm text-slate-600">{body}</p>
        </article>
      ))}
    </section>
  </div>
);

export default HomePage;
