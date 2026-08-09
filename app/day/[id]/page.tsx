'use client';
import { use, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';

export default function ChallengeDay({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const day = Math.min(60, Math.max(1, Number.parseInt(id, 10) || 1));
  const [submitted, setSubmitted] = useState(false);
  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');

  const progress = (day / 60) * 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (githubUrl && linkedinUrl) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-10">
      <div className="px-4 py-6 max-w-md mx-auto">
        
        <Link href="/dashboard">
          <Button variant="outline" className="mb-6 bg-slate-900 text-white border-slate-700">
            ← Back
          </Button>
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Day {day}</h1>
        <h2 className="text-xl text-orange-500 mb-6">Interactive Dashboard UI</h2>

        <Card className="bg-slate-800/50 border-slate-700 p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-300 text-sm">Challenge Progress</span>
            <span className="text-white font-bold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </Card>

        <Card className="bg-slate-800/50 border-slate-700 p-6 mb-6">
          <p className="text-slate-300 mb-4">Build a dashboard interface with charts, cards, and data visualization. Focus on layout and component composition.</p>
          <div className="space-y-2 text-slate-400 text-sm">
            <p>✓ Dashboard layout with sidebar</p>
            <p>✓ At least 3 different card components</p>
            <p>✓ One data visualization</p>
            <p>✓ Responsive design for mobile</p>
            <p className="text-slate-300 mt-4">⏱️ Estimated time: 3-4 hours</p>
          </div>
        </Card>

        {submitted ? (
          <Card className="bg-green-900/50 border-green-500 p-6 text-center">
            <h3 className="text-green-400 font-bold text-xl">🎉 Submitted!</h3>
            <p className="text-green-200 mt-2">Your streak is safe. Great job!</p>
          </Card>
        ) : (
          <Card className="bg-slate-800/50 border-slate-700 p-6">
            <h3 className="text-white font-bold mb-4">Submit Your Work</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label className="text-slate-300 text-sm">GitHub Repository URL</Label>
                <Input
                  type="url"
                  placeholder="https://github.com/..."
                  value={githubUrl}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => setGithubUrl(event.target.value)}
                  className="bg-slate-900/50 border-slate-700 text-white mt-2"
                />
              </div>
              <div>
                <Label className="text-slate-300 text-sm">LinkedIn Post URL</Label>
                <Input
                  type="url"
                  placeholder="https://linkedin.com/..."
                  value={linkedinUrl}
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) => setLinkedinUrl(event.target.value)}
                  className="bg-slate-900/50 border-slate-700 text-white mt-2"
                />
              </div>
              <Button
                type="submit"
                disabled={!githubUrl || !linkedinUrl}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white disabled:opacity-50"
              >
                Submit Day {day}
              </Button>
            </form>
          </Card>
        )}
      </div>
    </div>
  );
}