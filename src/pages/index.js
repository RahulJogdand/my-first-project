import Link from 'next/link';
export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white font-sans">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Creator Studio Pro</h1>
        <p className="text-xl text-slate-400 mb-8">Convert long videos into viral vertical shorts.</p>
        <Link href="/dashboard" className="bg-teal-500 text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-teal-400 transition-colors">Go to Dashboard</Link>
      </div>
    </div>
  )
}