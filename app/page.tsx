import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const mockData = {
  stats: {
    totalParticipants: 1247,
    activeToday: 892,
    submittedToday: 634
  },
  student: {
    name: "Priya Sharma",
    track: "Web Development",
    currentDay: 12,
    currentStreak: 8,
    longestStreak: 10,
    totalSubmissions: 11
  },
  companies: ["Google", "Microsoft", "Amazon", "Flipkart", "Swiggy", "Razorpay", "CRED", "Zerodha"]
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="px-4 py-8 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            AB<span className="text-orange-500">Talks</span>
          </h1>
          <p className="text-slate-400 text-sm">60-Day Coding Challenge</p>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
            Build Daily.<br />Ship Publicly.<br />Get Noticed.
          </h2>
          <p className="text-slate-300 text-lg mb-6">
            Join <span className="text-orange-500 font-semibold">{mockData.stats.totalParticipants.toLocaleString()}</span> Indian students building consistency.
          </p>
        </div>

        <Card className="bg-slate-800/50 border-slate-700 p-4 mb-8">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-slate-300">{mockData.stats.activeToday} active today</span>
            </div>
            <div className="text-slate-400">{mockData.stats.submittedToday} submitted</div>
          </div>
        </Card>

        <Link href="/dashboard" className="block mb-12">
          <Button className="w-full h-14 text-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold">
            Start Your Challenge
          </Button>
        </Link>

        <div className="mb-12">
          <h3 className="text-xl font-bold text-white mb-6 text-center">How It Works</h3>
          <div className="space-y-4">
            {[
              { num: '1', title: 'Pick Your Track', desc: 'Choose Web Dev, App Dev, or DSA.' },
              { num: '2', title: 'Build & Commit', desc: 'Code 2-3 hours daily. Push to GitHub.' },
              { num: '3', title: 'Share on LinkedIn', desc: 'Post your progress publicly.' },
              { num: '4', title: 'Get Noticed', desc: 'Recruiters see your consistency.' }
            ].map(step => (
              <div key={step.num} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500 font-bold">
                  {step.num}
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{step.title}</h4>
                  <p className="text-slate-400 text-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-center text-slate-400 text-sm mb-4">Students placed at</h3>
          <div className="grid grid-cols-4 gap-4">
            {mockData.companies.map((company) => (
              <div key={company} className="bg-slate-800/30 rounded-lg p-3 flex items-center justify-center">
                <span className="text-slate-300 text-xs font-semibold">{company}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link href="/dashboard">
            <Button className="w-full h-14 text-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold">
              Start Challenge Today
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}