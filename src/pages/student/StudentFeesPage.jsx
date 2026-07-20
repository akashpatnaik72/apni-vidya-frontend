import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  DollarSign,
  Download,
  Receipt,
  FileText,
  CheckCircle2,
  Calendar,
  Clock,
  Check,
  Award,
  Sparkles
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StatCard } from '../../components/common/StatCard';
import { useToast } from '../../context/ToastContext';

export const StudentFeesPage = () => {
  const { showToast } = useToast();
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);

  const studentFeeData = {
    studentName: 'Aarav Sharma',
    rollNo: '2026-JEE-01',
    courseName: 'IIT-JEE 2-Year Pinnacle Program',
    batch: 'JEE Super 30 (Batch A)',
    totalCourseFee: 125000,
    amountPaid: 125000,
    pendingAmount: 0,
    nextDueDate: 'N/A (Fully Cleared)',
    status: 'Paid In Full',
    installmentsTimeline: [
      { id: 1, name: 'Installment #1 (Admission Fee)', amount: 45000, dueDate: '15 Apr 2025', paidDate: '15 Apr 2025', mode: 'UPI / Razorpay', status: 'Completed', receiptNo: 'REC-2025-1042' },
      { id: 2, name: 'Installment #2 (Mid-Term Fee)', amount: 45000, dueDate: '15 Oct 2025', paidDate: '15 Oct 2025', mode: 'Bank HDFC Transfer', status: 'Completed', receiptNo: 'REC-2025-4890' },
      { id: 3, name: 'Installment #3 (Final Term Fee)', amount: 35000, dueDate: '15 Jul 2026', paidDate: '15 Jul 2026', mode: 'UPI / Razorpay', status: 'Completed', receiptNo: 'REC-2026-8901' },
    ],
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="success" size="sm">
              Status: {studentFeeData.status}
            </Badge>
            <span className="text-xs text-slate-400 font-mono font-semibold">Roll: {studentFeeData.rollNo}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-primary" /> My Fee Details & Payment Ledger
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            {studentFeeData.courseName} • {studentFeeData.batch}
          </p>
        </div>

        <Button
          variant="outline"
          icon={FileText}
          onClick={() => {
            setIsInvoiceModalOpen(true);
            showToast('Generating Master GST Tax Invoice PDF...', 'info');
          }}
        >
          Download Master Invoice PDF
        </Button>
      </div>

      {/* Top 4 Personalized Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          index={0}
          title="Total Course Fee"
          value={`₹${studentFeeData.totalCourseFee.toLocaleString()}`}
          subtitle="2-Year Program Total"
          icon={DollarSign}
          badgeColor="bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
        />
        <StatCard
          index={1}
          title="Total Amount Paid"
          value={`₹${studentFeeData.amountPaid.toLocaleString()}`}
          subtitle="3 / 3 Installments Cleared"
          trend="100% Cleared"
          trendType="up"
          icon={CheckCircle2}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
        <StatCard
          index={2}
          title="Pending Balance"
          value={`₹${studentFeeData.pendingAmount.toLocaleString()}`}
          subtitle="Zero Dues Outstanding"
          icon={CreditCard}
          badgeColor="bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400"
        />
        <StatCard
          index={3}
          title="Next Installment Due"
          value={studentFeeData.nextDueDate}
          subtitle="All Installments Paid"
          icon={Calendar}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
      </div>

      {/* Progress Timeline Bar & Stepper */}
      <Card topAccent className="space-y-6">
        <CardHeader>
          <CardTitle icon={Sparkles} subtitle="Step-by-step installment clearance timeline">
            Installment Progress Timeline
          </CardTitle>
          <Badge variant="success">3 of 3 Installments Paid</Badge>
        </CardHeader>

        <div>
          <div className="flex items-center justify-between text-xs font-bold mb-2">
            <span className="text-slate-700 dark:text-slate-300">Total Program Fee Settlement</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-mono">
              ₹{studentFeeData.amountPaid.toLocaleString()} / ₹{studentFeeData.totalCourseFee.toLocaleString()} (100%)
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-primary w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {studentFeeData.installmentsTimeline.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-xl bg-emerald-500 text-white flex items-center justify-center text-xs font-black">
                  <Check className="w-4 h-4" />
                </span>
                <Badge variant="success" size="sm">{item.status}</Badge>
              </div>

              <div>
                <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">{item.name}</h4>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">Receipt: {item.receiptNo}</p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500">Amount Paid:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-black text-sm">
                  ₹{item.amount.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Payment History Table */}
      <Card padding="p-0" className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Receipt className="w-4 h-4 text-primary" /> Payment Receipts & Ledger
          </h3>
          <span className="text-xs text-slate-400 font-mono font-bold">Showing 3 Receipts</span>
        </div>

        <Table headers={['Receipt No.', 'Installment Name', 'Amount (₹)', 'Payment Method', 'Paid Date', 'Status', 'Download']}>
          {studentFeeData.installmentsTimeline.map((rec) => (
            <TableRow key={rec.receiptNo}>
              <TableCell>
                <span className="font-mono font-extrabold text-xs text-primary">{rec.receiptNo}</span>
              </TableCell>

              <TableCell>
                <span className="font-bold text-slate-900 dark:text-white text-xs">{rec.name}</span>
              </TableCell>

              <TableCell>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">
                  ₹{rec.amount.toLocaleString()}
                </span>
              </TableCell>

              <TableCell>
                <Badge variant="neutral" size="sm">{rec.mode}</Badge>
              </TableCell>

              <TableCell>
                <span className="text-xs text-slate-500 font-medium">{rec.paidDate}</span>
              </TableCell>

              <TableCell>
                <Badge variant="success" size="sm">{rec.status}</Badge>
              </TableCell>

              <TableCell>
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Download}
                  onClick={() => {
                    setSelectedReceipt(rec);
                    showToast(`Downloading Receipt ${rec.receiptNo}`, 'success');
                  }}
                >
                  Download Receipt
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <Modal
          isOpen={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          title="Official Student Payment Receipt"
          subtitle={`GST Tax Receipt: ${selectedReceipt.receiptNo}`}
        >
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-4 text-xs">
            <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Allen & Vidya Academy 2.0</h2>
                <p className="text-xs text-slate-500">GST Registration: 07AAAAA0000A1Z5</p>
              </div>
              <Badge variant="success" size="lg">PAID RECEIPT</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 uppercase font-extrabold block">Billed To:</span>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">{studentFeeData.studentName}</span>
                <p className="text-slate-500">{studentFeeData.batch}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-400 uppercase font-extrabold block">Payment Date:</span>
                <span className="font-bold text-slate-900 dark:text-white">{selectedReceipt.paidDate}</span>
              </div>
            </div>

            <div className="border-t border-b border-slate-200 dark:border-slate-800 py-3 flex justify-between items-center text-sm font-bold">
              <span>{selectedReceipt.name}</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-black text-lg">
                ₹{selectedReceipt.amount.toLocaleString()}
              </span>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedReceipt(null)}>Close</Button>
              <Button variant="gradient" icon={Download} onClick={() => setSelectedReceipt(null)}>Print / PDF</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Invoice Modal */}
      <Modal
        isOpen={isInvoiceModalOpen}
        onClose={() => setIsInvoiceModalOpen(false)}
        title="Master Fee Tax Invoice"
        subtitle="Consolidated 2-Year Program GST Tax Statement"
      >
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-4 text-xs">
          <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">Allen & Vidya Academy 2.0</h2>
              <p className="text-xs text-slate-500">Master GST Registration: 07AAAAA0000A1Z5</p>
            </div>
            <Badge variant="success" size="lg">100% PAID IN FULL</Badge>
          </div>

          <div className="space-y-1">
            <span className="font-extrabold text-slate-900 dark:text-white text-sm block">{studentFeeData.studentName}</span>
            <p className="text-slate-500 font-medium">Roll No: {studentFeeData.rollNo} • Program: {studentFeeData.courseName}</p>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" onClick={() => setIsInvoiceModalOpen(false)}>Close</Button>
            <Button variant="gradient" icon={Download} onClick={() => setIsInvoiceModalOpen(false)}>Download Master PDF</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
