import { Link } from 'react-router';

const Home = () => {
  return (
    <div className="max-w-4xl">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-5xl font-extrabold text-white mb-6 tracking-tight">
          Welcome to the <span className="text-indigo-400">Dream Team</span>
        </h1>
        <p className="text-xl text-slate-400 leading-relaxed mb-8">
          We are a specialized group of developers and creators dedicated to
          building high-performance web applications. This project serves as a
          demonstration of advanced **React Router 7** patterns, including
          dynamic segment matching and navigation state management.
        </p>

        <div className="flex gap-4">
          <Link
            to="/team"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20"
          >
            Explore Team
          </Link>
        </div>
      </section>

      {/* Quick Info Grid */}
      <div className="grid md:grid-cols-2 gap-6 border-t border-slate-800 pt-12">
        <div className="p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50">
          <h3 className="text-indigo-400 font-bold mb-2">Dynamic Routing</h3>
          <p className="text-sm text-slate-400">
            This app uses `useParams` to map URL strings to a local data object,
            ensuring each profile is rendered dynamically.
          </p>
        </div>
        <div className="p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50">
          <h3 className="text-indigo-400 font-bold mb-2">Active Navigation</h3>
          <p className="text-sm text-slate-400">
            Leveraging `NavLink` to provide real-time visual feedback to users
            based on the current browser URL.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
