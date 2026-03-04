import React from 'react';

const Tracking = () => {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Tracking</h1>
        <p className="text-sm text-muted-foreground mt-2">Custom tracking configuration</p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-muted-foreground">Tracking configuration will be available soon.</p>
      </div>
    </div>
  );
};

export default Tracking;