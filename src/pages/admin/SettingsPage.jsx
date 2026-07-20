import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, School, Upload, Shield, Bell, Globe, Moon, Save, CheckCircle2, FileText } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';

export const SettingsPage = () => {
  const { institute, setInstitute } = useData();
  const { theme, toggleTheme } = useTheme();

  const [activeTab, setActiveTab] = useState('Profile');
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);

  const [profileForm, setProfileForm] = useState({
    name: institute.name,
    tagline: institute.tagline,
    phone: institute.phone,
    email: institute.email,
    address: institute.address,
    gst: institute.gst,
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setInstitute({ ...institute, ...profileForm });
    setIsSavedModalOpen(true);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Settings className="w-7 h-7 text-primary" /> Institute Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
          Manage institute identity branding, SMS gateway credentials, logo upload, and security policies.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl">
        {['Profile', 'Branding', 'Notifications', 'Security'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === tab
                ? 'bg-primary text-white shadow-md shadow-primary/20'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Profile Settings */}
      {activeTab === 'Profile' && (
        <Card topAccent>
          <form onSubmit={handleSaveProfile} className="space-y-4 max-w-2xl">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <School className="w-5 h-5 text-primary" /> Institute Master Profile
            </h3>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Official Academy / Institute Name
              </label>
              <input
                type="text"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Platform Tagline
              </label>
              <input
                type="text"
                value={profileForm.tagline}
                onChange={(e) => setProfileForm({ ...profileForm, tagline: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Official Contact Email
                </label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Physical Campus Address
              </label>
              <textarea
                rows={2}
                value={profileForm.address}
                onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
              />
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="submit" variant="gradient" icon={Save}>
                Save Changes
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Branding & Logo Upload UI */}
      {activeTab === 'Branding' && (
        <Card topAccent className="space-y-6 max-w-2xl">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Upload className="w-5 h-5 text-primary" /> Logo Upload & Brand Theme
          </h3>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Institute Logo
            </label>
            <div className="flex items-center gap-4">
              <img src={institute.logo} alt="Logo" className="w-20 h-20 rounded-2xl object-cover ring-2 ring-primary/20" />
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-4 text-center hover:border-primary transition-colors cursor-pointer flex-1 bg-slate-50 dark:bg-slate-800">
                <Upload className="w-6 h-6 text-primary mx-auto mb-1" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Upload SVG / High-Res PNG</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white">Active System Theme</h4>
              <p className="text-[11px] text-slate-400 font-medium">Current mode: {theme.toUpperCase()}</p>
            </div>
            <Button variant="outline" onClick={toggleTheme} icon={Moon}>
              Toggle Theme
            </Button>
          </div>
        </Card>
      )}

      {/* Notifications Tab */}
      {activeTab === 'Notifications' && (
        <Card topAccent className="space-y-4 max-w-2xl">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" /> SMS & WhatsApp Dispatch Triggers
          </h3>
          {[
            { title: 'Absent Alert SMS to Parents', desc: 'Trigger automatically at 11:00 AM daily if student marked absent' },
            { title: 'Fee Due Payment Reminders', desc: 'Send automated WhatsApp alerts 5 days prior to fee due date' },
            { title: 'Instant Mock Test Result SMS', desc: 'Dispatch rank & percentile breakdown upon OMR scan upload' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 text-xs">
              <div>
                <h4 className="font-extrabold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-slate-400 font-medium mt-0.5">{item.desc}</p>
              </div>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary rounded cursor-pointer" />
            </div>
          ))}
        </Card>
      )}

      {/* Security Tab */}
      {activeTab === 'Security' && (
        <Card topAccent className="space-y-4 max-w-2xl">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" /> Two-Factor & Role Access Policies
          </h3>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
            <span className="font-extrabold text-slate-900 dark:text-white block">Multi-Role Session Timeout</span>
            <p className="text-slate-400 font-medium">Automatic logout after 30 minutes of inactivity across admin devices.</p>
          </div>
          <Button variant="outline" icon={FileText} onClick={() => setIsAuditModalOpen(true)}>
            Export Audit Logs
          </Button>
        </Card>
      )}

      {/* Audit Logs Modal */}
      <Modal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        title="Security Audit Logs"
        subtitle="Recent administrative login sessions and IP records"
      >
        <div className="space-y-3 text-xs">
          {[
            { action: 'Admin Login', user: 'Dr. Bansal', ip: '192.168.1.45', time: 'Today 10:14 AM' },
            { action: 'Fee Receipt #8901 Generated', user: 'Admin Office', ip: '192.168.1.12', time: '15 Jul 2026' },
            { action: 'New Batch "JEE Super 30 B" Created', user: 'Academic Head', ip: '192.168.1.90', time: '12 Jul 2026' },
          ].map((log, i) => (
            <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <div>
                <span className="font-extrabold text-slate-900 dark:text-white block">{log.action}</span>
                <span className="text-[10px] text-slate-400">{log.user} • IP: {log.ip}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">{log.time}</span>
            </div>
          ))}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <Button variant="outline" onClick={() => setIsAuditModalOpen(false)}>Close Log</Button>
          </div>
        </div>
      </Modal>

      {/* Saved Modal */}
      <Modal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        title="Settings Updated"
        subtitle="Institute profile changes saved successfully"
      >
        <div className="space-y-4 text-xs">
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>Master institute profile details have been synced across all active portal sessions.</span>
          </div>
          <div className="pt-2 flex justify-end">
            <Button variant="gradient" onClick={() => setIsSavedModalOpen(false)}>Done</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
