import React, { useState } from 'react';
import { MessageSquare, Send, Phone } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../context/ToastContext';

export const ParentMessagesPage = () => {
  const { showToast } = useToast();
  const [msg, setMsg] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!msg) return;
    showToast('Message sent to Dr. R. K. Handa (Faculty Lead)', 'success');
    setMsg('');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <MessageSquare className="w-7 h-7 text-primary" /> Direct Faculty Messaging Gateway
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Communicate directly with Aarav's lead mentors and Director office.</p>
      </div>

      <Card topAccent className="max-w-2xl space-y-4">
        <form onSubmit={handleSend} className="space-y-3">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Send Message To</label>
            <select className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold">
              <option>Dr. R. K. Handa (Physics Lead)</option>
              <option>Director Office - Dr. S. K. Bansal</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Message Content</label>
            <textarea rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Type your query regarding Aarav's progress..." className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium" />
          </div>
          <div className="pt-2 flex justify-end"><Button variant="gradient" type="submit" icon={Send}>Send Message</Button></div>
        </form>
      </Card>
    </div>
  );
};
