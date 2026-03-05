import React from 'react';
import { FileJson, Target, Gift, Activity, MessageCircle, AlertTriangle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Button } from '../components/ui/button';

const Dashboard = ({ config }) => {
  const { t } = useLanguage();
  
  // Config'den stats hesapla - config yoksa veya boşsa 0 göster
  const stats = {
    mainQuests: (config?.Quests || []).length,
    dailyQuests: (config?.DailyQuests || []).length,
    weeklyQuests: (config?.WeeklyQuests || []).length,
    totalQuests: (config?.Quests || []).length + (config?.DailyQuests || []).length + (config?.WeeklyQuests || []).length
  };

  const statCards = [
    { title: t('dashboard.totalQuests'), value: stats.totalQuests, icon: Target, color: 'text-primary' },
    { title: t('dashboard.mainQuests'), value: stats.mainQuests, icon: Target, color: 'text-accent-foreground' },
    { title: t('dashboard.dailyQuests'), value: stats.dailyQuests, icon: Activity, color: 'text-status-success' },
    { title: t('dashboard.weeklyQuests'), value: stats.weeklyQuests, icon: Gift, color: 'text-status-info' },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">{t('dashboard.title')}</h1>
        <p className="text-sm text-muted-foreground mt-2">Lethal Quests - Ark Plugin Config Editor</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            data-testid={`stat-card-${index}`}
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
        <h2 className="text-2xl font-semibold mb-6">{t('dashboard.quickActions')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/quests"
            data-testid="quick-action-quests"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <Target className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">{t('quests.addQuest')}</p>
              <p className="text-xs text-muted-foreground">{t('quests.newQuest')}</p>
            </div>
          </a>
          
          <a
            href="/rewards"
            data-testid="quick-action-rewards"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <Gift className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">{t('nav.rewards')}</p>
              <p className="text-xs text-muted-foreground">{t('rewards.subtitle')}</p>
            </div>
          </a>
          
          <a
            href="/tracking"
            data-testid="quick-action-tracking"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <Activity className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">{t('nav.tracking')}</p>
              <p className="text-xs text-muted-foreground">{t('tracking.subtitle')}</p>
            </div>
          </a>
          
          <a
            href="/import-export"
            data-testid="quick-action-import"
            className="group p-4 rounded-lg border border-border hover:bg-accent transition-all hover:border-primary/50 flex flex-col gap-3"
          >
            <FileJson className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="font-medium">{t('nav.importExport')}</p>
              <p className="text-xs text-muted-foreground">{t('importExport.importDesc')}</p>
            </div>
          </a>
        </div>
      </div>

      {/* Test Aşaması Uyarısı */}
      <div className="rounded-xl border border-yellow-500/50 bg-yellow-500/10 p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2 text-yellow-500">{t('dashboard.betaTitle')}</h3>
            <p className="text-sm text-muted-foreground">
              {t('dashboard.betaDesc')}
            </p>
          </div>
        </div>
      </div>

      {/* Destek & Discord */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-2 text-primary">Legendary Gaming - Lethal Quests</h3>
            <p className="text-sm text-muted-foreground">
              Ark Survival Evolved/Ascended quest plugin editor. Create quests, manage rewards, and configure tracking systems with ease.
            </p>
          </div>
          <a
            href="https://discord.gg/YOUR_INVITE_LINK"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="discord-support-btn"
          >
            <Button className="bg-[#5865F2] hover:bg-[#4752C4] text-white gap-2">
              <MessageCircle className="w-5 h-5" />
              {t('dashboard.discordSupport')}
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
