// app/team/page.tsx
import Link from "next/link";

export default function TeamListPage() {
  const teamMembers = [
    { 
      id: "1", 
      name: "Farizal Hendra", 
      role: "Project Manager", 
      initials: "FH",
      color: "bg-blue-600"
    },
    { 
      id: "2", 
      name: "Rafki Mustafa", 
      role: "Lead QA Engineer", 
      initials: "RM",
      color: "bg-purple-600"
    },
    { 
      id: "3", 
      name: "Korniawan Prabowo", 
      role: "Senior Developer", 
      initials: "KP",
      color: "bg-emerald-600"
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
            Our Creative Team
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Kenali lebih dekat para profesional di balik kesuksesan startup kami. 
            Kami berdedikasi untuk memberikan solusi terbaik.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <div 
              key={member.id} 
              className="group relative bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]"
            >
              {/* Avatar Icon */}
              <div className={`w-14 h-14 ${member.color} rounded-xl flex items-center justify-center text-white font-bold text-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {member.initials}
              </div>

              {/* Info */}
              <h2 className="text-xl font-bold text-white mb-1">
                {member.name}
              </h2>
              <p className="text-slate-400 font-medium mb-6">
                {member.role}
              </p>

              {/* Action Link */}
              <Link 
                href={`/team/${member.id}`} 
                className="inline-flex items-center text-sm font-semibold text-blue-400 group-hover:text-blue-300 transition-colors"
              >
                Lihat Profil Detail 
                <svg 
                  className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}