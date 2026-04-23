// app/team/[id]/page.tsx

export default async function TeamDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> // Tipe data sekarang adalah Promise
}) {
  // 1. WAJIB di-await untuk Next.js 15
  const { id } = await params; 

  const teamMembers = [
    { id: "1", name: "Farizal Hendra", role: "Project Manager", email: "farizal@startup.com", bio: "Expert in Information Systems." },
    { id: "2", name: "Rafki Mustafa", role: "Lead QA Engineer", email: "rafki@startup.com", bio: "Specialist in Automation Testing." },
    { id: "3", name: "Korniawan Prabowo", role: "Senior Developer", email: "korniawan@startup.com", bio: "Fullstack Developer." },
  ];

  const user = teamMembers.find((member) => member.id === id);

  if (!user) {
    return (
      <div className="p-10 text-center text-white bg-black min-h-screen">
        <h1 className="text-xl font-bold">User Tidak Ditemukan (ID: {id})</h1>
        <a href="/team" className="text-blue-400 underline">Kembali ke daftar tim</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black p-10">
      <div className="max-w-xl mx-auto p-10 border border-gray-700 rounded-xl shadow-xl bg-gray-900 text-white">
        <h1 className="text-3xl font-bold text-blue-400">{user.name}</h1>
        <p className="text-xl text-gray-400 mb-6">{user.role}</p>
        
        <div className="space-y-4 border-t border-gray-700 pt-6">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Bio:</strong> {user.bio}</p>
        </div>

        <div className="mt-8">
          <a href="/team" className="text-blue-400 hover:text-blue-300">← Kembali ke Daftar</a>
        </div>
      </div>
    </div>
  );
}