import React, { useState } from 'react';

const topicsData = [
  { id: 1, name: "Thermodynamics", category: "Physics" },
  { id: 2, name: "Calculus", category: "Mathematics" },
  { id: 3, name: "Organic Chemistry", category: "Chemistry" },
  { id: 4, name: "Data Structures", category: "Computer Science" },
  { id: 5, name: "Modern History", category: "History" }
];

export default function TopicSearch() {
  const [search, setSearch] = useState('');
  const filtered = topicsData.filter(topic =>
    topic.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start py-12">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold text-violet-700 mb-6 text-center font-sans">
          Explore Topics
        </h1>
        <input
          type="text"
          placeholder="Search topics..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-5 py-3 mb-7 rounded-xl border border-slate-200 focus:ring-2 focus:ring-violet-400 font-medium text-slate-800 text-lg transition"
          style={{ fontFamily: 'DM Sans, Inter, Arial, sans-serif' }}
        />
        <div className="space-y-5">
          {filtered.length > 0 ? filtered.map(topic => (
            <div
              key={topic.id}
              className="flex items-center justify-between bg-white shadow-md hover:shadow-xl hover:scale-[1.03] transition-transform duration-150 p-5 rounded-xl border-l-4 border-emerald-400"
            >
              <div>
                <div className="text-xl font-semibold text-violet-700">{topic.name}</div>
                <div className="text-emerald-500 font-medium">{topic.category}</div>
              </div>
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
          )) : (
            <div className="flex flex-col items-center text-slate-500 py-8 text-lg italic">
                <span className="text-4xl mb-2">🔍</span>
                No topics found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
