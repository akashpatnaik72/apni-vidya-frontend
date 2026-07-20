import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Bell, Lock, Moon, Save, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';

export const StudentSettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Preferences updated successfully', 'success');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Settings className="w-7 h-7 text-primary" /> Student Portal Preferences
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Customize SMS alerts, mock test notification triggers, and portal visual theme.
        </p>
      </div>

      <Card topAccent className="max-w-2xl space-y-6">
        <form onSubmit={handleSave} className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" /> Notification Triggers
          </h3>

          {[
            { title: 'Instant Mock Test Result Alerts', desc: 'Receive SMS & portal notification as soon as OMR scan evaluation completes.' },
            { title: 'Class Timetable & Schedule Change Alerts', desc: 'Receive notification if lecture room or faculty timing is updated.' },
            { title: 'New DPP Sheet Upload Notifications', desc: 'Receive alert when Dr. Handa publishes new problem sheets.' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 text-xs">
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-slate-400 font-medium mt-0.5">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary rounded cursor-pointer" />
            </div>
          ))}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Active Portal Theme</h4>
              <p className="text-[11px] text-slate-400 font-medium">Current theme mode: {theme.toUpperCase()}</p>
            </div>
            <Button variant="outline" type="button" onClick={toggleTheme} icon={Moon}>
              Toggle Theme
            </Button>
          </div>

          <div className="pt-4 flex justify-end">
            <Button variant="gradient" type="submit" icon={Save}>
              Save Preferences
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
