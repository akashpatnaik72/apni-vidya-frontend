import React from 'react';
import { Settings, Bell, Moon } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useTheme } from '../../context/ThemeContext';

export const TeacherSettingsPage = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
          <Settings className="w-7 h-7 text-primary" /> Faculty Portal Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">Configure evaluation notifications and portal theme preferences.</p>
      </div>

      <Card topAccent className="max-w-2xl space-y-4">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">Active Theme Mode</h3>
        <p className="text-xs text-slate-400">Current theme: {theme.toUpperCase()}</p>
        <Button variant="outline" onClick={toggleTheme} icon={Moon}>Toggle Theme</Button>
      </Card>
    </div>
  );
};
