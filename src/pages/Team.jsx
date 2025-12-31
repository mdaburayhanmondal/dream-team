import React from 'react';
import { Link } from 'react-router';
import { teamData } from '../data';

const Team = () => {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Meet the Team</h1>
      {teamData.map((member) => {
        return (
          <Link
            key={member.id}
            to={`/team/${member.id}`}
            className="p-4 rounded-lg border border-slate-700 bg-slate-800 hover:border-slate-500 transition-all"
          >
            <span className="font-bold">{member.name}</span>
            <p className="text-sm opacity-70">{member.role}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Team;
