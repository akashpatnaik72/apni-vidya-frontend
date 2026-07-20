import React, { useState } from 'react';
import { Upload, FileText, Plus, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';

export const TeacherMaterialsPage = () => {
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <Upload className="w-7 h-7 text-primary" /> Faculty Study Material Publisher
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Upload PDF notes and DPP problem sheets for your batches.</p>
        </div>
        <Button variant="gradient" icon={Plus} onClick={() => setIsOpen(true)}>Upload Material PDF</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'Physics DPP #14: Rotational Dynamics.pdf', batch: 'JEE Super 30', date: '18 Jul 2026' },
          { title: 'Calculus Integration Master Sheet.pdf', batch: 'JEE Velocity', date: '15 Jul 2026' },
        ].map((doc, i) => (
          <Card key={i} topAccent>
            <Badge variant="primary">{doc.batch}</Badge>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-2">{doc.title}</h3>
            <p className="text-xs text-slate-400 mt-1">Uploaded on {doc.date}</p>
          </Card>
        ))}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Upload PDF Material" subtitle="Publish to student portal">
        <form onSubmit={(e) => { e.preventDefault(); setIsOpen(false); showToast('Material Published!', 'success'); }} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Material Title</label>
            <input type="text" required defaultValue="Physics DPP Sheet #15.pdf" className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold" />
          </div>
          <div className="pt-2 flex justify-end gap-3"><Button variant="outline" type="button" onClick={() => setIsOpen(false)}>Cancel</Button><Button variant="gradient" type="submit" icon={Upload}>Publish</Button></div>
        </form>
      </Modal>
    </div>
  );
};
