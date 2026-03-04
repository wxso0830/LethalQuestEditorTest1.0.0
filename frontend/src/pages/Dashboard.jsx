import React, { useState, useEffect } from 'react';
import { FileJson, Target, Gift, Activity } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    mainQuests: 0,
    dailyQuests: 0,
    weeklyQuests: 0,
    totalQuests: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/config`);
      const config = response.data.data || {};
      
      const main = (config.Quests || []).length;
      const daily = (config.DailyQuests || []).length;
      const weekly = (config.WeeklyQuests || []).length;

      setStats({
        mainQuests: main,
        dailyQuests: daily,
        weeklyQuests: weekly,
        totalQuests: main + daily + weekly
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const statCards = [
    { title: 'Total Quests', value: stats.totalQuests, icon: Target, color: 'text-primary' },
    { title: 'Main Quests', value: stats.mainQuests, icon: Target, color: 'text-accent-foreground' },
    { title: 'Daily Quests', value: stats.dailyQuests, icon: Activity, color: 'text-status-success' },
    { title: 'Weekly Quests', value: stats.weeklyQuests, icon: Gift, color: 'text-status-info' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-2">Lethal Quests - Ark Plugin Config Editor</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            data-testid={`stat-card-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
            className="p-6 rounded-xl border border-border bg-surface shadow-sm hover:shadow-md transition-all hover:border-primary/50"
          >
            <div className="flex flex-col space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface p-6">
        <h2 className="text-2xl font-semibold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/quests"
            data-testid="quick-action-quests"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <Target className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">Create Quest</p>
              <p className="text-xs text-muted-foreground">Add new quest</p>
            </div>
          </a>
          
          <a
            href="/rewards"
            data-testid="quick-action-rewards"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <Gift className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">Manage Rewards</p>
              <p className="text-xs text-muted-foreground">Configure rewards</p>
            </div>
          </a>
          
          <a
            href="/tracking"
            data-testid="quick-action-tracking"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <Activity className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">Setup Tracking</p>
              <p className="text-xs text-muted-foreground">Configure tracking</p>
            </div>
          </a>
          
          <a
            href="/import-export"
            data-testid="quick-action-import"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <FileJson className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">Import Config</p>
              <p className="text-xs text-muted-foreground">Load from file</p>
            </div>
          </a>
        </div>
      </div>

      <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
        <h3 className="text-lg font-semibold mb-2 text-primary">Legendary Gaming - Lethal Quests</h3>
        <p className="text-sm text-muted-foreground">
          Ark Survival Evolved/Ascended quest plugin editor. Create quests, manage rewards, and configure tracking systems with ease.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;