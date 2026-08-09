import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

const challengeDays = Array.from({ length: 60 }, (_, index) => index + 1)
const completedDays = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])

export default function DashboardPage() {
  const currentDay = 12
  const completion = (completedDays.size / challengeDays.length) * 100

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/" className="text-2xl font-bold">
              AB<span className="text-orange-500">Talks</span>
            </Link>
            <p className="mt-1 text-sm text-slate-400">Your 60-day building dashboard</p>
          </div>
          <Link href="/">
            <Button variant="outline">Back home</Button>
          </Link>
        </header>

        <section className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
          <Card className="border-orange-500/30 bg-orange-500/10 p-6 md:row-span-2">
            <p className="text-sm font-medium text-orange-300">Current challenge</p>
            <h1 className="mt-2 text-3xl font-bold">Day {currentDay}: Dashboard UI</h1>
            <p className="mt-3 text-slate-300">
              Build a responsive dashboard with cards, charts, and thoughtful component composition.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Link href={`/day/${currentDay}`}>
                <Button>Continue Day {currentDay}</Button>
              </Link>
              <span className="text-sm text-slate-400">3-4 hours</span>
            </div>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50 p-5">
            <p className="text-sm text-slate-400">Current streak</p>
            <p className="mt-2 text-3xl font-bold">8 days</p>
            <p className="mt-1 text-sm text-green-400">Keep it going</p>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50 p-5">
            <p className="text-sm text-slate-400">Total submissions</p>
            <p className="mt-2 text-3xl font-bold">11</p>
            <p className="mt-1 text-sm text-slate-400">Best: 10-day streak</p>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50 p-5 md:col-span-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300">Challenge progress</span>
              <span className="font-bold">{Math.round(completion)}%</span>
            </div>
            <Progress value={completion} className="mt-3 h-2" />
            <p className="mt-3 text-sm text-slate-400">11 of 60 days completed</p>
          </Card>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold">Challenge roadmap</h2>
              <p className="mt-1 text-sm text-slate-400">Choose any completed day to review it.</p>
            </div>
            <span className="text-sm text-orange-400">Web Development</span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 md:grid-cols-10">
            {challengeDays.map((day) => {
              const isCompleted = completedDays.has(day)
              const isCurrent = day === currentDay

              return (
                <Link
                  key={day}
                  href={`/day/${day}`}
                  className={`flex aspect-square items-center justify-center rounded-lg border text-sm font-semibold transition-colors ${
                    isCurrent
                      ? 'border-orange-400 bg-orange-500 text-white'
                      : isCompleted
                        ? 'border-green-500/40 bg-green-500/10 text-green-300 hover:bg-green-500/20'
                        : 'border-slate-700 bg-slate-800/40 text-slate-500 hover:border-slate-500 hover:text-slate-300'
                  }`}
                >
                  {day}
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}