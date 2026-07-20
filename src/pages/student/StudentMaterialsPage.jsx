import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Search, Filter, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { useToast } from '../../context/ToastContext';

export const StudentMaterialsPage = () => {
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedDoc, setSelectedDoc] = useState(null);

  const materials = [
    { id: 1, title: 'Physics DPP #14: Rotational Dynamics & Torque.pdf', subject: 'Physics', teacher: 'Dr. R. K. Handa', size: '2.4 MB', date: '18 Jul 2026', downloads: 142 },
    { id: 2, title: 'Calculus Integration PYQ 10-Year Master Sheet.pdf', subject: 'Mathematics', teacher: 'Er. Vineet Agarwal', size: '4.8 MB', date: '15 Jul 2026', downloads: 210 },
    { id: 3, title: 'Organic Chemistry Name Reactions Quick Summary.pdf', subject: 'Chemistry', teacher: 'Prof. Sunita Deshmukh', size: '1.9 MB', date: '10 Jul 2026', downloads: 188 },
    { id: 4, title: 'Electrostatics & Gauss Law Problem Shortcuts.pdf', subject: 'Physics', teacher: 'Dr. R. K. Handa', size: '3.1 MB', date: '05 Jul 2026', downloads: 165 },
  ];

  const filtered = materials.filter((m) => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || m.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Download className="w-7 h-7 text-primary" /> Study Materials & DPP Vault
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Download PDF DPP problem sheets, faculty lecture notes, and 10-year PYQ booklets.
        </p>
      </div>

      <Card padding="p-4" className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search document title..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 font-medium"
          />
        </div>

        <div className="flex items-center gap-2">
          {['All', 'Physics', 'Chemistry', 'Mathematics'].map((s) => (
            <button
              key={s}
              onClick={() => setSelectedSubject(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedSubject === s ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </Card>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <Card key={m.id} topAccent className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="primary" size="sm">{m.subject}</Badge>
                  <span className="text-[10px] text-slate-400 font-mono">{m.size}</span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">{m.title}</h3>
                <p className="text-xs text-slate-400 font-medium mt-1">Uploaded by: {m.teacher} • {m.date}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">{m.downloads} Downloads</span>
                <Button
                  variant="gradient"
                  size="sm"
                  icon={Download}
                  onClick={() => {
                    setSelectedDoc(m);
                    showToast(`Downloading ${m.title}`, 'success');
                  }}
                >
                  Download PDF
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState title="No Materials Found" description="No study PDFs match your search filter." actionLabel="Reset" onAction={() => setSearchQuery('')} />
      )}

      {selectedDoc && (
        <Modal isOpen={!!selectedDoc} onClose={() => setSelectedDoc(null)} title="Download Confirmation" subtitle={selectedDoc.title}>
          <div className="space-y-4 text-xs">
            <p className="text-slate-600 dark:text-slate-300 font-medium">Downloading <strong>{selectedDoc.title}</strong> ({selectedDoc.size}).</p>
            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedDoc(null)}>Cancel</Button>
              <Button variant="gradient" icon={Download} onClick={() => setSelectedDoc(null)}>Start Download</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
