import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Trophy,
  Award,
  Medal,
  Crown,
  TrendingUp,
  Sparkles,
  Search,
  Filter,
  BarChart3,
  Star
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatCard } from '../../components/common/StatCard';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { CustomChartTooltip } from '../../components/common/CustomChartTooltip';

export const StudentLeaderboardPage = () => {
  const [activeFilter, setActiveFilter] = useState('All India');

  const topRankers = [
    { rank: 1, name: 'Aarav Sharma', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150', batch: 'JEE Super 30 (Batch A)', score: '282 / 300', percentile: '99.84 %ile', badge: '🥇 Gold Topper', isUser: true },
    { rank: 2, name: 'Priya Patel', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', batch: 'JEE Super 30 (Batch A)', score: '278 / 300', percentile: '99.75 %ile', badge: '🥈 Silver Medal', isUser: false },
    { rank: 3, name: 'Ananya Gupta', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150', batch: 'NEET Achievers 2026', score: '275 / 300', percentile: '99.68 %ile', badge: '🥉 Bronze Medal', isUser: false },
    { rank: 4, name: 'Kabir Mehta', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150', batch: 'NEET Achievers 2026', score: '268 / 300', percentile: '99.50 %ile', badge: 'Top 5 Star', isUser: false },
    { rank: 5, name: 'Rohan Verma', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', batch: 'JEE Super 30 (Batch A)', score: '265 / 300', percentile: '99.35 %ile', badge: 'Top 5 Star', isUser: false },
    { rank: 6, name: 'Devansh Nanda', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150', batch: 'JEE Pinnacle 2026', score: '258 / 300', percentile: '99.10 %ile', badge: 'Top 10 Star', isUser: false },
    { rank: 7, name: 'Diya Roy', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150', batch: 'JEE Crash Velocity', score: '252 / 300', percentile: '98.90 %ile', badge: 'Top 10 Star', isUser: false },
    { rank: 8, name: 'Ishita Malhotra', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150', batch: 'Foundation 10th Elite', score: '248 / 300', percentile: '98.70 %ile', badge: 'Top 10 Star', isUser: false },
    { rank: 9, name: 'Aditya Singhania', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150', batch: 'JEE Pinnacle 2026', score: '245 / 300', percentile: '98.50 %ile', badge: 'Top 10 Star', isUser: false },
    { rank: 10, name: 'Tanya Kashyap', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=150', batch: 'NEET Achievers 2026', score: '240 / 300', percentile: '98.20 %ile', badge: 'Top 10 Star', isUser: false },
  ];

  const scoreComparisonData = topRankers.slice(0, 5).map((r) => ({
    name: r.name.split(' ')[0],
    score: parseInt(r.score.split('/')[0]),
  }));

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Trophy className="w-7 h-7 text-amber-500" /> All India & Institute Leaderboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Track student AIR rankings, batch toppers, monthly honors, and score comparisons.
          </p>
        </div>

        <Badge variant="warning" size="lg" className="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200">
          🏆 You are Currently Rank #1 in Batch!
        </Badge>
      </div>

      {/* Top 4 Rank Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Batch Rank"
          value="Rank #1"
          subtitle="Top in JEE Super 30"
          icon={Crown}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={1}
          title="Institute Rank"
          value="Rank #1"
          subtitle="Top among 1,485 Students"
          icon={Trophy}
          badgeColor="bg-yellow-50 text-yellow-600 dark:bg-yellow-950/50 dark:text-yellow-400"
        />
        <StatCard
          index={2}
          title="All India Rank (AIR)"
          value="AIR #14"
          subtitle="All India CBT Grand Mocks"
          trend="Top 20 Nationally"
          trendType="up"
          icon={Award}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={3}
          title="Percentile Score"
          value="99.84 %ile"
          subtitle="Score: 282 / 300"
          icon={Sparkles}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
      </div>

      {/* Podium Showcase for Top 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Rank #2 */}
        <Card topAccent className="order-2 md:order-1 text-center flex flex-col justify-between border-slate-300 dark:border-slate-700">
          <div>
            <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center font-black text-xl mx-auto mb-2 shadow-md">
              🥈
            </div>
            <img src={topRankers[1].avatar} alt={topRankers[1].name} className="w-16 h-16 rounded-2xl object-cover mx-auto ring-4 ring-slate-300 dark:ring-slate-700" />
            <h3 className="font-extrabold text-slate-900 dark:text-white mt-2 text-base">{topRankers[1].name}</h3>
            <p className="text-xs text-slate-400 font-medium">{topRankers[1].batch}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <span className="font-black text-slate-900 dark:text-white text-lg">{topRankers[1].score}</span>
            <span className="text-xs text-emerald-500 font-extrabold block">{topRankers[1].percentile}</span>
          </div>
        </Card>

        {/* Rank #1 Topper */}
        <Card topAccent className="order-1 md:order-2 text-center flex flex-col justify-between border-amber-400 dark:border-amber-600 bg-gradient-to-b from-amber-500/10 to-transparent">
          <div>
            <div className="w-14 h-14 rounded-full bg-amber-500 text-white flex items-center justify-center font-black text-2xl mx-auto mb-2 shadow-lg ring-4 ring-amber-400/40">
              🥇
            </div>
            <img src={topRankers[0].avatar} alt={topRankers[0].name} className="w-20 h-20 rounded-2xl object-cover mx-auto ring-4 ring-amber-400 shadow-xl" />
            <div className="flex items-center justify-center gap-1 mt-2">
              <h3 className="font-black text-slate-900 dark:text-white text-lg">{topRankers[0].name}</h3>
              <Badge variant="warning" size="sm">YOU</Badge>
            </div>
            <p className="text-xs text-amber-600 dark:text-amber-400 font-bold">{topRankers[0].batch}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-amber-200 dark:border-amber-800/60">
            <span className="font-black text-slate-900 dark:text-white text-xl">{topRankers[0].score}</span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-black block">{topRankers[0].percentile}</span>
          </div>
        </Card>

        {/* Rank #3 */}
        <Card topAccent className="order-3 md:order-3 text-center flex flex-col justify-between border-amber-700/40">
          <div>
            <div className="w-12 h-12 rounded-full bg-amber-700/20 text-amber-700 dark:text-amber-400 flex items-center justify-center font-black text-xl mx-auto mb-2 shadow-md">
              🥉
            </div>
            <img src={topRankers[2].avatar} alt={topRankers[2].name} className="w-16 h-16 rounded-2xl object-cover mx-auto ring-4 ring-amber-700/40" />
            <h3 className="font-extrabold text-slate-900 dark:text-white mt-2 text-base">{topRankers[2].name}</h3>
            <p className="text-xs text-slate-400 font-medium">{topRankers[2].batch}</p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
            <span className="font-black text-slate-900 dark:text-white text-lg">{topRankers[2].score}</span>
            <span className="text-xs text-emerald-500 font-extrabold block">{topRankers[2].percentile}</span>
          </div>
        </Card>
      </div>

      {/* Grid: Top 10 Table & Score Comparison BarChart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top 10 Leaderboard Table */}
        <Card padding="p-0" className="lg:col-span-2 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Crown className="w-4 h-4 text-amber-500" /> Top 10 National Rankers
            </h3>
            <span className="text-xs text-slate-400 font-mono font-bold">Updated Post Mock #4</span>
          </div>

          <Table headers={['Rank', 'Student Name', 'Batch Program', 'Score', 'Percentile', 'Badge']}>
            {topRankers.map((r) => (
              <TableRow key={r.rank} className={r.isUser ? 'bg-amber-500/10 dark:bg-amber-500/15 font-bold' : ''}>
                <TableCell>
                  <span className={`font-mono font-black text-sm ${r.rank === 1 ? 'text-amber-500' : 'text-slate-700 dark:text-slate-300'}`}>
                    #{r.rank}
                  </span>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-3">
                    <img src={r.avatar} alt={r.name} className="w-9 h-9 rounded-xl object-cover ring-2 ring-primary/20" />
                    <div>
                      <span className="font-extrabold text-slate-900 dark:text-white block flex items-center gap-1.5">
                        {r.name} {r.isUser && <Badge variant="warning" size="sm">You</Badge>}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">{r.batch}</span>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <span className="text-xs font-semibold">{r.batch}</span>
                </TableCell>

                <TableCell>
                  <span className="font-black text-slate-900 dark:text-white text-xs">{r.score}</span>
                </TableCell>

                <TableCell>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs">{r.percentile}</span>
                </TableCell>

                <TableCell>
                  <Badge variant={r.rank === 1 ? 'warning' : 'primary'} size="sm">{r.badge}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </Card>

        {/* Top 5 Score Comparison BarChart */}
        <Card topAccent>
          <CardHeader>
            <CardTitle icon={BarChart3} subtitle="Score differential between top 5 rankers">
              Top 5 Ranker Score Comparison
            </CardTitle>
          </CardHeader>
          <div className="h-72 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                <XAxis dataKey="name" stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <YAxis domain={[240, 300]} stroke="#94A3B8" tick={{ fontSize: 11 }} />
                <Tooltip content={<CustomChartTooltip unit="Marks" />} />
                <Bar dataKey="score" fill="#F59E0B" radius={[8, 8, 0, 0]} name="Score / 300" isAnimationActive animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};
