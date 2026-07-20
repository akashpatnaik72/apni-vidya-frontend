import React, { useState } from 'react';
import { Sparkles, BrainCircuit, Plus, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';

export const TeacherTestsPage = () => {
  const { showToast } = useToast();
  const [isAiOpen, setIsAiOpen] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <BrainCircuit className="w-7 h-7 text-primary" /> Faculty Test Paper Creator & AI Suite
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">Generate OMR question papers aligned to NTA JEE/NEET patterns.</p>
        </div>
        <Button variant="gradient" icon={Sparkles} onClick={() => setIsAiOpen(true)}>AI Test Generator</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: 'All India Grand Mock #5 (Physics Section)', questions: 30, marks: 120, status: 'Published' },
          { title: 'Mechanics Chapter Speed Test', questions: 20, marks: 80, status: 'Draft' },
        ].map((t, i) => (
          <Card key={i} topAccent>
            <div className="flex justify-between items-center">
              <Badge variant="primary">{t.status}</Badge>
              <span className="text-xs font-mono font-bold text-slate-400">{t.questions} MCQs • {t.marks} Marks</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-2">{t.title}</h3>
          </Card>
        ))}
      </div>

      <Modal isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} title="AI Paper Generator" subtitle="Physics Mechanics">
        <div className="space-y-4 text-xs">
          <p className="text-slate-600 dark:text-slate-300 font-medium">Generated 30 Questions with complete step-by-step solutions.</p>
          <div className="pt-2 flex justify-end"><Button variant="gradient" onClick={() => { setIsAiOpen(false); showToast('Test Paper Exported to PDF', 'success'); }}>Export Test Paper</Button></div>
        </div>
      </Modal>
    </div>
  );
};
