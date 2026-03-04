import React, { useState, useEffect } from 'react';
import { FileJson, Zap, Target, Gift } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    questsCount: 0,
    rewardsCount: 0,
    trackingCount: 0,
    lastSync: null
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/config`);
      const config = response.data.data || {};
      
      setStats({
        questsCount: (config.Quests || []).length + (config.DailyQuests || []).length + (config.WeeklyQuests || []).length,
        rewardsCount: Object.keys(config.RandomDinoRewards || {}).length + Object.keys(config.RandomItemRewards || {}).length,
        trackingCount: Object.keys(config.CustomTracking || {}).length,
        lastSync: config.updated_at || 'Never'
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const statCards = [
    { title: 'Total Quests', value: stats.questsCount, icon: Target, color: 'text-primary' },
    { title: 'Reward Tiers', value: stats.rewardsCount, icon: Gift, color: 'text-accent' },
    { title: 'Tracking Items', value: stats.trackingCount, icon: Zap, color: 'text-status-success' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-2">Ark Plugin Config Editor</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            data-testid={`stat-card-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
            className="p-6 rounded-xl border border-border bg-surface shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="/quests"
            data-testid="quick-action-quests"
            className="p-4 rounded-lg border border-border hover:bg-accent transition-colors flex items-center gap-3"
          >
            <Target className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium">Create Quest</p>
              <p className="text-xs text-muted-foreground">Add new main, daily or weekly quest</p>
            </div>
          </a>
          <a
            href="/rewards"
            data-testid="quick-action-rewards"
            className="p-4 rounded-lg border border-border hover:bg-accent transition-colors flex items-center gap-3"
          >
            <Gift className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium">Manage Rewards</p>
              <p className="text-xs text-muted-foreground">Configure dino and item rewards</p>
            </div>
          </a>
          <a
            href="/import-export"
            data-testid="quick-action-import"
            className="p-4 rounded-lg border border-border hover:bg-accent transition-colors flex items-center gap-3"
          >
            <FileJson className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium">Import Config</p>
              <p className="text-xs text-muted-foreground">Load configuration from JSON file</p>
            </div>
          </a>
          <a
            href="/tracking"
            data-testid="quick-action-tracking"
            className="p-4 rounded-lg border border-border hover:bg-accent transition-colors flex items-center gap-3"
          >
            <Zap className="w-5 h-5 text-primary" />
            <div>
              <p className="font-medium">Setup Tracking</p>
              <p className="text-xs text-muted-foreground">Configure custom tracking events</p>
            </div>
          </a>
        </div>
      </div>

      {/* Info Box */}
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
        <h3 className="text-lg font-semibold mb-2">Ark Plugin Editor</h3>
        <p className="text-sm text-muted-foreground">
          Bu editor ile Ark Survival Evolved/Ascended quest plugin'inizi kolayca yapılandırabilirsiniz. 
          Görevler oluşturun, ödüller ekleyin ve tracking sistemlerini yapılandırın.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;