import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Megaphone, Pin, Plus, Users, Send, CheckCircle2, Search, Filter, Eye } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';

export const AnnouncementsPage = () => {
  const { announcements, addAnnouncement } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedNoticeForView, setSelectedNoticeForView] = useState(null);

  const [form, setForm] = useState({
    title: '',
    message: '',
    target: 'All',
    category: 'General Notice',
    priority: 'High',
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    addAnnouncement({
      ...form,
      author: 'Director Office',
    });
    setIsCreateModalOpen(false);
    setForm({ title: '', message: '', target: 'All', category: 'General Notice', priority: 'High' });
  };

  const filtered = announcements.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTarget = activeFilter === 'All' || a.target === activeFilter || a.target === 'All';
    return matchesSearch && matchesTarget;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Megaphone className="w-7 h-7 text-primary" /> Notice Board & Announcements
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Broadcast exam notifications, holiday alerts, and academic news to students & parents.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsCreateModalOpen(true)}>
          Create Announcement
        </Button>
      </div>

      {/* Search & Filter Toolbar */}
      <Card padding="p-4" className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notice title or content..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:border-primary focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-900 rounded-2xl w-fit">
          {['All', 'Students', 'Teachers', 'Parents'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveFilter(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeFilter === t
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {t} Notices
            </button>
          ))}
        </div>
      </Card>

      {/* Announcement Cards or Empty State */}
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
                    <Badge variant="neutral" size="sm">Audience: {anc.target}</Badge>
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
                  <Button variant="ghost" size="sm" icon={Eye} onClick={() => setSelectedNoticeForView(anc)}>
                    View Dispatch Logs
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Notices Found"
          description="No announcements match your search query."
          actionLabel="Clear Search"
          onAction={() => { setSearchQuery(''); setActiveFilter('All'); }}
        />
      )}

      {/* Notice Detail View Modal */}
      {selectedNoticeForView && (
        <Modal
          isOpen={!!selectedNoticeForView}
          onClose={() => setSelectedNoticeForView(null)}
          title={`Notice Detail — ${selectedNoticeForView.title}`}
          subtitle={`Dispatched: ${selectedNoticeForView.date}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
              <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">{selectedNoticeForView.title}</h4>
              <p className="text-slate-600 dark:text-slate-300 font-medium leading-relaxed">{selectedNoticeForView.message}</p>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
              <span>SMS Gateway Status: Delivered to 1,485 Guard Contact Numbers</span>
              <Badge variant="success">100% Sent</Badge>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <Button variant="outline" onClick={() => setSelectedNoticeForView(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Create Announcement Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Broadcast New Notice"
        subtitle="Select target group, category and announcement message"
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Notice Title
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Schedule for All India Mock Test #5"
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Target Group
              </label>
              <select
                value={form.target}
                onChange={(e) => setForm({ ...form, target: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
              >
                <option value="All">All (Students, Teachers, Parents)</option>
                <option value="Students">Students Only</option>
                <option value="Teachers">Teachers Only</option>
                <option value="Parents">Parents Only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-semibold"
              >
                <option>Exam Notice</option>
                <option>Holiday Alert</option>
                <option>PTM Notice</option>
                <option>Study Material</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Message Body
            </label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Detailed announcement text..."
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsCreateModalOpen(false)}>Cancel</Button>
            <Button variant="gradient" type="submit" icon={Send}>Broadcast Notice</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
