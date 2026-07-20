import React, { useState } from 'react';
import { CreditCard, DollarSign, Download, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { useToast } from '../../context/ToastContext';

export const ParentFeesPage = () => {
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-primary" /> Child Fee Receipts & Statements
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">IIT-JEE 2-Year Program fee ledger for Aarav Sharma.</p>
        </div>
        <Button variant="outline" icon={Download} onClick={() => { setIsOpen(true); showToast('Generating Master GST Invoice...', 'info'); }}>Master Tax Invoice</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card topAccent>
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Total Program Fee</span>
          <span className="text-xl font-black text-slate-900 dark:text-white">₹1,25,000</span>
        </Card>
        <Card topAccent>
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Amount Cleared</span>
          <span className="text-xl font-black text-emerald-600">₹1,25,000 (100%)</span>
        </Card>
        <Card topAccent>
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Pending Balance</span>
          <span className="text-xl font-black text-slate-900 dark:text-white">₹0.00</span>
        </Card>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Master GST Tax Invoice" subtitle="Aarav Sharma — Roll 2026-JEE-01">
        <div className="space-y-4 text-xs">
          <p className="text-slate-600 dark:text-slate-300 font-medium">100% Fee Paid in Full. Tax GST ID: 07AAAAA0000A1Z5.</p>
          <div className="pt-2 flex justify-end gap-3"><Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button><Button variant="gradient" icon={Download} onClick={() => setIsOpen(false)}>Download PDF</Button></div>
        </div>
      </Modal>
    </div>
  );
};
