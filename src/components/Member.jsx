import { useParams, Link } from 'react-router';
import { teamData } from '../data';

const Member = () => {
  const { name } = useParams();

  // Find member by ID (lowercase to prevent URL case-sensitivity issues)
  const member = teamData.find((m) => m.id === name.toLowerCase());

  // Error handling for invalid URL parameters
  if (!member) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl text-red-400 mb-4">Member Not Found</h2>
        <Link to="/team" className="text-indigo-400 hover:underline">
          ← Back to Team
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 animate-in fade-in duration-500">
      <Link
        to="/team"
        className="text-indigo-400 text-sm hover:underline mb-6 inline-block"
      >
        ← Back to List
      </Link>

      <h1 className="text-4xl font-black mb-2">{member.name}</h1>
      <p className="text-indigo-400 font-mono uppercase tracking-widest text-sm mb-6">
        {member.role}
      </p>

      <div className="bg-slate-900/50 p-6 rounded-xl italic text-slate-300 leading-relaxed">
        "{member.bio}"
      </div>
    </div>
  );
};

export default Member;
