import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Pin, Search, Filter, Eye, Bell, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

export const StudentNoticesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedNotice, setSelectedNotice] = useState(null);

  const studentNotices = [
    {
      id: 'ANC-101',
      title: '🚀 All India Grand Mock Test #5 Scheduled for Sunday',
      message: 'Mandatory for all JEE Advanced aspirants. Test timing: 09:00 AM - 12:00 PM. OMR sheets will be evaluated with instant AI breakdown.',
      author: 'Director Office - Dr. S. K. Bansal',
      date: 'Today, 10:30 AM',
      category: 'Exam Notice',
      priority: 'High',
      isPinned: true
    },
    {
      id: 'ANC-103',
      title: '📚 New Advanced Organic Chemistry & Mechanics Worksheets Uploaded',
      message: 'Students can now download Level-3 subjective problem sets from their student portal study material section.',
      author: 'Prof. Sunita Deshmukh',
      date: '18 Jul 2026',
      category: 'Study Material',
      priority: 'Normal',
      isPinned: false
    },
    {
      id: 'ANC-104',
      title: '🏆 JEE Super 30 Special Doubt Clearing Session on Wednesday',
      message: 'Special 2-hour 1-on-1 problem solving counter set up at Doubt Counter #1 with Er. Vineet Agarwal.',
      author: 'Academic Coordinator',
      date: '16 Jul 2026',
      category: 'Academic',
      priority: 'Medium',
      isPinned: false
    }
  ];

  const filtered = studentNotices.filter((anc) => {
    const matchesSearch =
      anc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      anc.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || anc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Megaphone className="w-7 h-7 text-primary" /> Student Notice Board & Announcements
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Exam alerts, holiday notifications, PTM schedules, and academic news broadcasted to your batch.
          </p>
        </div>

        <Badge variant="primary" size="lg">
          Official Student Broadcast Channel
        </Badge>
      </div>

      {/* Filter Toolbar */}
      <Card padding="p-4" className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notice title or message..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:border-primary focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl">
          {['All', 'Exam Notice', 'Study Material', 'Academic'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {/* Notices List */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((anc) => (
            <motion.div key={anc.id} whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
              <Card topAccent className={`relative overflow-hidden ${anc.isPinned ? 'border-l-4 border-l-amber-500' : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    {anc.isPinned && (
                      <span className="flex items-center gap-1 text-[11px] font-extrabold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                        <Pin className="w-3 h-3 fill-current" /> PINNED ANNOUNCEMENT
                      </span>
                    )}
                    <Badge variant="primary" size="sm">{anc.category}</Badge>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{anc.date}</span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
                  {anc.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed font-medium">
                  {anc.message}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Published by: <strong className="text-slate-700 dark:text-slate-200">{anc.author}</strong></span>
                  <Button variant="ghost" size="sm" icon={Eye} onClick={() => setSelectedNotice(anc)}>
                    View Full Announcement
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Notices Found"
          description="No student announcements match your search term."
          actionLabel="Clear Search"
          onAction={() => { setSearchQuery(''); setSelectedCategory('All'); }}
        />
      )}

      {/* Notice View Modal */}
      {selectedNotice && (
        <Modal
          isOpen={!!selectedNotice}
          onClose={() => setSelectedNotice(null)}
          title={`Notice Detail — ${selectedNotice.title}`}
          subtitle={`Dispatched: ${selectedNotice.date}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
              <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">{selectedNotice.title}</h4>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{selectedNotice.message}</p>
              <p className="text-slate-400 text-[11px] pt-2 border-t border-slate-200 dark:border-slate-700">Author: {selectedNotice.author}</p>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedNotice(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
