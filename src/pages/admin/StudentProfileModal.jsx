import React from 'react';
import {
  User,
  Phone,
  Mail,
  Calendar,
  Award,
  FileText,
  CreditCard,
  Percent,
  TrendingUp,
  Download,
  ShieldCheck,
  School
} from 'lucide-react';
import { Modal } from '../../components/ui/Modal';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export const StudentProfileModal = ({ student, isOpen, onClose }) => {
  if (!student) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Student Master Profile"
      subtitle={`Roll Number: ${student.rollNo || '2026-JEE-01'}`}
      maxWidth="max-w-4xl"
    >
      <div className="space-y-6">
        {/* Header Profile Summary */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <img
              src={student.avatar}
              alt={student.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-md"
            />
            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h2 className="text-2xl font-black">{student.name}</h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-extrabold bg-white/20 text-white">
                  Rank #{student.rank || 1}
                </span>
              </div>
              <p className="text-xs text-blue-100 mt-1 font-semibold">{student.batch}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-blue-200 mt-2">
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {student.phone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {student.email}</span>
              </div>
            </div>
          </div>

          <div className="flex sm:flex-col gap-2 items-center sm:items-end">
            <Badge variant={student.feeStatus === 'Paid' ? 'success' : student.feeStatus === 'Partial' ? 'warning' : 'danger'}>
              Fee Status: {student.feeStatus}
            </Badge>
            <span className="text-xs text-blue-100 font-medium">Joined: {student.joinDate}</span>
          </div>
        </div>

        {/* Academic & Guardian Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <School className="w-4 h-4 text-primary" /> Academic Profile
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                <span className="text-slate-500 dark:text-slate-400">Assigned Batch</span>
                <span className="font-bold text-slate-900 dark:text-white">{student.batch}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                <span className="text-slate-500 dark:text-slate-400">Overall Attendance</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{student.attendance}%</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 dark:text-slate-400">Average Percentile</span>
                <span className="font-bold text-primary">{student.performanceScore || 94}%</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-primary" /> Guardian / Parent Details
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                <span className="text-slate-500 dark:text-slate-400">Parent Name</span>
                <span className="font-bold text-slate-900 dark:text-white">{student.parentName || 'Rajesh Sharma'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/60 dark:border-slate-700/60">
                <span className="text-slate-500 dark:text-slate-400">Emergency Contact</span>
                <span className="font-bold text-slate-900 dark:text-white">{student.parentPhone || '+91 98123 00001'}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500 dark:text-slate-400">SMS Notification Alert</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fee Payment Breakdown */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-primary" /> Fee Ledger Overview
          </h4>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Total Course Fee</span>
              <p className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">₹{(student.totalFee || 125000).toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40">
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">Paid Amount</span>
              <p className="text-base font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">₹{(student.paidAmount || 125000).toLocaleString()}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/40">
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">Pending Balance</span>
              <p className="text-base font-extrabold text-amber-700 dark:text-amber-400 mt-0.5">₹{(student.pendingAmount || 0).toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Recent Tests Table */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-primary" /> Mock Test Performance History
          </h4>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden text-xs">
            <table className="w-full text-left">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold">
                <tr>
                  <th className="p-3">Test Title</th>
                  <th className="p-3">Score</th>
                  <th className="p-3">Batch Rank</th>
                  <th className="p-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(student.recentTests && student.recentTests.length > 0 ? student.recentTests : [
                  { testName: "JEE Main Full Mock #4", score: "282/300", rank: 1, date: "12 Jul 2026" },
                  { testName: "Physics Mechanics Advanced", score: "92/100", rank: 2, date: "05 Jul 2026" }
                ]).map((t, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-slate-900 dark:text-white">{t.testName}</td>
                    <td className="p-3 font-bold text-primary">{t.score}</td>
                    <td className="p-3"><Badge variant="primary" size="sm">Rank #{t.rank}</Badge></td>
                    <td className="p-3 text-slate-400">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Documents */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" /> Uploaded Student Documents
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "Aadhaar_Card_Verified.pdf", size: "1.2 MB" },
              { name: "Class_10th_Marksheet.pdf", size: "2.4 MB" }
            ].map((doc, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{doc.name}</p>
                    <span className="text-[10px] text-slate-400">{doc.size}</span>
                  </div>
                </div>
                <button onClick={() => alert(`Downloading ${doc.name}`)} className="p-1.5 text-primary hover:bg-primary/10 rounded-lg">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>Close</Button>
          <Button variant="primary" icon={Download} onClick={() => alert("Downloading full student academic passport PDF...")}>Export Profile PDF</Button>
        </div>
      </div>
    </Modal>
  );
};
