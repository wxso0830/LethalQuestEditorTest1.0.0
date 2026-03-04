import React from 'react';

const Messages = () => {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Messages</h1>
        <p className="text-sm text-muted-foreground mt-2">Configure message templates</p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-muted-foreground">Message configuration will be available soon.</p>
      </div>
    </div>
  );
};

export default Messages;