import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard,
  DollarSign,
  Download,
  Plus,
  Receipt,
  FileText,
  CheckCircle2,
  Search,
  Filter,
  Calendar,
  Clock,
  ShieldCheck,
  Check,
  ArrowRight,
  Sparkles,
  Award
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Table, TableRow, TableCell } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import { StatCard } from '../../components/common/StatCard';
import { EmptyState } from '../../components/ui/EmptyState';

export const FeesPage = () => {
  const { feesHistory, students, addFeePayment, stats, currentRole } = useData();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('All');
  const [isCollectModalOpen, setIsCollectModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [isPayOnlineModalOpen, setIsPayOnlineModalOpen] = useState(false);

  const [feeForm, setFeeForm] = useState({
    studentId: 'STU-1001',
    studentName: 'Aarav Sharma',
    batch: 'JEE Super 30 (Batch A)',
    amount: 35000,
    paymentMode: 'UPI / Razorpay',
  });

  const handleCollectSubmit = (e) => {
    e.preventDefault();
    addFeePayment(feeForm);
    showToast(`Payment of ₹${feeForm.amount.toLocaleString()} logged for ${feeForm.studentName}`, 'success');
    setIsCollectModalOpen(false);
  };

  // Student Personalized Fee View Data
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

  // =========================================================================
  // STUDENT ROLE VIEW: Personalized "My Fee Details"
  // =========================================================================
  if (currentRole === 'student' || currentRole === 'parent') {
    return (
      <div className="space-y-6 sm:space-y-8">
        {/* Student Fee Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="success" size="sm">
                Payment Status: {studentFeeData.status}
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

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={FileText}
              onClick={() => {
                setIsInvoiceModalOpen(true);
                showToast('Generating Master GST Invoice PDF...', 'info');
              }}
            >
              Download Master Invoice PDF
            </Button>
          </div>
        </div>

        {/* Top 4 Personalized Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            index={0}
            title="Total Course Fee"
            value={`₹${studentFeeData.totalCourseFee.toLocaleString()}`}
            subtitle="2-Year Program Fee"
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

        {/* Installment Progress Timeline Card */}
        <Card topAccent className="space-y-6">
          <CardHeader>
            <CardTitle icon={Sparkles} subtitle="Step-by-step installment clearance breakdown">
              Installment Clearance Progress Timeline
            </CardTitle>
            <Badge variant="success">3 of 3 Installments Paid</Badge>
          </CardHeader>

          {/* Progress Bar */}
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

          {/* Stepper Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {studentFeeData.installmentsTimeline.map((item, idx) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 space-y-3 relative overflow-hidden"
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

                <div className="text-[10px] text-slate-400 flex items-center justify-between">
                  <span>Paid Date: {item.paidDate}</span>
                  <span>{item.mode}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Upcoming Installment & Payment Status Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card topAccent className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <CardHeader>
                <CardTitle icon={Clock} subtitle="Schedule for future installment dues">
                  Upcoming Installments & Dues Status
                </CardTitle>
                <Badge variant="success">No Dues Outstanding</Badge>
              </CardHeader>

              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs space-y-2">
                <h4 className="font-extrabold text-emerald-900 dark:text-emerald-300 text-sm flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-500" /> All Fee Installments Completed
                </h4>
                <p className="text-emerald-700 dark:text-emerald-400 font-medium leading-relaxed">
                  Congratulations! You have completed all 3 installment fee payments for the <strong>IIT-JEE 2-Year Pinnacle Program</strong>. No further fee payments are due for the current academic session.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-semibold">Account Status: <strong className="text-emerald-600 dark:text-emerald-400">100% In Good Standing</strong></span>
              <Button
                variant="outline"
                size="sm"
                icon={CreditCard}
                onClick={() => {
                  setIsPayOnlineModalOpen(true);
                }}
              >
                Payment Gateway Log
              </Button>
            </div>
          </Card>

          {/* Master Invoice Summary Box */}
          <Card topAccent className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white flex flex-col justify-between border-indigo-500/20">
            <div>
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Receipt className="w-4 h-4 text-cyan-400" /> Official Tax Document
              </div>
              <h3 className="text-xl font-black text-white">Download GST Fee Tax Invoice</h3>
              <p className="text-xs text-indigo-200 mt-2 leading-relaxed font-medium">
                Official Allen & Vidya Academy 2.0 fee receipt with GST registration number: 07AAAAA0000A1Z5.
              </p>
            </div>

            <div className="mt-6 space-y-2">
              <Button
                variant="gradient"
                className="w-full"
                icon={Download}
                onClick={() => {
                  setIsInvoiceModalOpen(true);
                  showToast('Downloading Master Tax Invoice...', 'success');
                }}
              >
                Download Master Tax Invoice
              </Button>
            </div>
          </Card>
        </div>

        {/* Student Payment History Table */}
        <Card padding="p-0" className="overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Receipt className="w-4 h-4 text-primary" /> My Payment Receipts & Transactions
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
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-4">
              <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Allen & Vidya Academy 2.0</h2>
                  <p className="text-xs text-slate-500 font-medium">GST Registration: 07AAAAA0000A1Z5</p>
                  <p className="text-xs text-slate-500 font-medium">South Extension Branch, New Delhi</p>
                </div>
                <Badge variant="success" size="lg">PAID RECEIPT</Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 uppercase font-extrabold block">Billed To:</span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">{studentFeeData.studentName}</span>
                  <p className="text-slate-500">{studentFeeData.batch}</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 uppercase font-extrabold block">Payment Date:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{selectedReceipt.paidDate}</span>
                  <p className="text-slate-500">Mode: {selectedReceipt.mode}</p>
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

        {/* Master Invoice Modal */}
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
              <p className="text-slate-500 font-medium">Total Billed: ₹{studentFeeData.totalCourseFee.toLocaleString()} (Zero Dues Pending)</p>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsInvoiceModalOpen(false)}>Close</Button>
              <Button variant="gradient" icon={Download} onClick={() => setIsInvoiceModalOpen(false)}>Download Master PDF</Button>
            </div>
          </div>
        </Modal>

        {/* Pay Online Gateway Log Modal */}
        <Modal
          isOpen={isPayOnlineModalOpen}
          onClose={() => setIsPayOnlineModalOpen(false)}
          title="Payment Gateway Log"
          subtitle="Razorpay / HDFC Transaction History"
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-800 dark:text-emerald-300">
              All 3 installment transactions processed through 256-bit SSL encrypted gateway.
            </div>
            <div className="pt-2 flex justify-end">
              <Button variant="outline" onClick={() => setIsPayOnlineModalOpen(false)}>Close</Button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  // =========================================================================
  // ADMIN ROLE VIEW: Master Fee Collection & Ledger
  // =========================================================================
  const filteredHistory = feesHistory.filter((rec) => {
    const matchesSearch =
      rec.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.receiptNo.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod = selectedMethod === 'All' || rec.paymentMode.includes(selectedMethod);
    return matchesSearch && matchesMethod;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-primary" /> Fee Collection & Invoices
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Generate GST fee receipts, track pending installments and view payment transactions.
          </p>
        </div>

        <Button variant="gradient" icon={Plus} onClick={() => setIsCollectModalOpen(true)}>
          Collect Fee Payment
        </Button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <StatCard
          index={0}
          title="Total Collected Fee"
          value={`₹${(stats.totalRevenue / 100000).toFixed(2)}L`}
          subtitle="Cleared installments"
          trend="+18.2%"
          trendType="up"
          icon={DollarSign}
          badgeColor="bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"
        />
        <StatCard
          index={1}
          title="Pending Next Installment"
          value={`₹${(stats.pendingFees / 100000).toFixed(2)}L`}
          subtitle="Due within 30 days"
          icon={CreditCard}
          badgeColor="bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"
        />
        <StatCard
          index={2}
          title="Overdue Reminders"
          value={`₹${(stats.overdueFees / 100000).toFixed(2)}L`}
          subtitle="SMS alerts dispatched"
          trend="Action required"
          trendType="down"
          icon={Receipt}
          badgeColor="bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400"
        />
      </div>

      {/* Filter Toolbar */}
      <Card padding="p-4" className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student name or receipt no..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:border-primary focus:outline-none font-medium"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-200/80 dark:border-slate-800 focus:outline-none font-bold"
          >
            <option value="All">All Payment Modes</option>
            <option value="UPI">UPI / Online</option>
            <option value="Bank">Bank Transfer</option>
            <option value="Card">Credit / Debit Card</option>
            <option value="Cheque">Cheque / Cash</option>
          </select>
        </div>
      </Card>

      {/* Payment Ledger History Table */}
      {filteredHistory.length > 0 ? (
        <Card padding="p-0" className="overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/40">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Receipt className="w-4 h-4 text-primary" /> Fee Transaction Receipts
            </h3>
            <span className="text-xs text-slate-400 font-mono font-bold">Showing {filteredHistory.length} Receipts</span>
          </div>

          <Table headers={['Receipt No.', 'Student Details', 'Batch', 'Amount (₹)', 'Payment Method', 'Date', 'Invoice']}>
            {filteredHistory.map((rec) => (
              <TableRow key={rec.receiptNo}>
                <TableCell>
                  <span className="font-mono font-extrabold text-xs text-primary">{rec.receiptNo}</span>
                </TableCell>

                <TableCell>
                  <div>
                    <span className="font-extrabold text-slate-900 dark:text-white block">{rec.studentName}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-semibold">{rec.studentId || 'STU-1001'}</span>
                  </div>
                </TableCell>

                <TableCell>
                  <span className="text-xs font-semibold">{rec.batch}</span>
                </TableCell>

                <TableCell>
                  <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">
                    ₹{Number(rec.amount).toLocaleString()}
                  </span>
                </TableCell>

                <TableCell>
                  <Badge variant="neutral" size="sm">{rec.paymentMode}</Badge>
                </TableCell>

                <TableCell>
                  <span className="text-xs text-slate-500 font-medium">{rec.date}</span>
                </TableCell>

                <TableCell>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={FileText}
                    onClick={() => setSelectedReceipt(rec)}
                  >
                    View Receipt
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        </Card>
      ) : (
        <EmptyState
          title="No Transactions Found"
          description="No fee transaction records match your search filter."
          actionLabel="Reset Search"
          onAction={() => { setSearchQuery(''); setSelectedMethod('All'); }}
        />
      )}

      {/* Receipt Preview Modal */}
      {selectedReceipt && (
        <Modal
          isOpen={!!selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          title="Official Fee Receipt"
          subtitle={`GST Tax Invoice: ${selectedReceipt.receiptNo}`}
        >
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-4">
            <div className="flex justify-between items-start border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Allen & Vidya Academy 2.0</h2>
                <p className="text-xs text-slate-500 font-medium">GST Registration: 07AAAAA0000A1Z5</p>
                <p className="text-xs text-slate-500 font-medium">South Extension Branch, New Delhi</p>
              </div>
              <Badge variant="success" size="lg">PAID RECEIPT</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-slate-400 uppercase font-extrabold block">Billed To:</span>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">{selectedReceipt.studentName}</span>
                <p className="text-slate-500">{selectedReceipt.batch}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-400 uppercase font-extrabold block">Payment Date:</span>
                <span className="font-bold text-slate-900 dark:text-white">{selectedReceipt.date}</span>
                <p className="text-slate-500">Mode: {selectedReceipt.paymentMode}</p>
              </div>
            </div>

            <div className="border-t border-b border-slate-200 dark:border-slate-800 py-3 flex justify-between items-center text-sm font-bold">
              <span>Installment Fee Collected</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-black text-lg">
                ₹{Number(selectedReceipt.amount).toLocaleString()}
              </span>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSelectedReceipt(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Collect Fee Payment Modal */}
      <Modal
        isOpen={isCollectModalOpen}
        onClose={() => setIsCollectModalOpen(false)}
        title="Collect Fee Payment"
        subtitle="Log offline cash/cheque or online UPI transaction"
      >
        <form onSubmit={handleCollectSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
              Select Student
            </label>
            <select
              value={feeForm.studentName}
              onChange={(e) => {
                const s = students.find((st) => st.name === e.target.value);
                setFeeForm({
                  ...feeForm,
                  studentName: e.target.value,
                  studentId: s?.id || 'STU-1001',
                  batch: s?.batch || 'JEE Super 30',
                });
              }}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-bold"
            >
              {students.map((s) => (
                <option key={s.id} value={s.name}>{s.name} ({s.batch})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Amount Received (₹)
              </label>
              <input
                type="number"
                required
                value={feeForm.amount}
                onChange={(e) => setFeeForm({ ...feeForm, amount: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Payment Mode
              </label>
              <select
                value={feeForm.paymentMode}
                onChange={(e) => setFeeForm({ ...feeForm, paymentMode: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none font-semibold"
              >
                <option>UPI / Razorpay</option>
                <option>Bank HDFC Transfer</option>
                <option>Credit / Debit Card</option>
                <option>Cash Receipt</option>
                <option>Cheque Deposit</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={() => setIsCollectModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gradient" type="submit" icon={CheckCircle2}>
              Confirm Payment Receipt
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
