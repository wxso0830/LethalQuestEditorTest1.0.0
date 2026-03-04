import React from 'react';

const SettingsPage = () => {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-2">Database and UI preferences</p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-muted-foreground">Settings configuration will be available soon.</p>
      </div>
    </div>
  );
};

export default SettingsPage;