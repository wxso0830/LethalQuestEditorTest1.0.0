import React, { useState } from 'react';
import { Upload, Download, FileJson, Check, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { useLanguage } from '../i18n/LanguageContext';

const ImportExport = ({ config, setConfig }) => {
  const { t } = useLanguage();
  const [jsonData, setJsonData] = useState('');
  const [validationStatus, setValidationStatus] = useState(null);

  const validateJson = (text) => {
    try {
      const parsed = JSON.parse(text);
      if (typeof parsed === 'object' && parsed !== null) {
        setValidationStatus({ valid: true, message: t('importExport.validJson') });
        return parsed;
      }
      setValidationStatus({ valid: false, message: t('importExport.invalidJson') });
      return null;
    } catch (e) {
      setValidationStatus({ valid: false, message: e.message });
      return null;
    }
  };

  const handleJsonChange = (e) => {
    const text = e.target.value;
    setJsonData(text);
    if (text.trim()) {
      validateJson(text);
    } else {
      setValidationStatus(null);
    }
  };

  const loadCurrentConfig = () => {
    if (Object.keys(config).length === 0) {
      toast.error(t('importExport.noActiveConfig'));
      return;
    }
    setJsonData(JSON.stringify(config, null, 2));
    setValidationStatus({ valid: true, message: t('importExport.validJson') });
    toast.success(t('toast.saved'));
  };

  const applyConfig = () => {
    const parsed = validateJson(jsonData);
    if (parsed) {
      setConfig(parsed);
      toast.success(t('importExport.configApplied'));
    } else {
      toast.error(t('importExport.invalidJson'));
    }
  };

  const exportConfig = () => {
    try {
      const dataToExport = jsonData || JSON.stringify(config, null, 2);
      const blob = new Blob([dataToExport], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `config_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success(t('importExport.exportSuccess'));
    } catch (error) {
      toast.error(t('toast.error'));
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target.result;
        setJsonData(text);
        const parsed = validateJson(text);
        if (parsed) {
          toast.success(t('importExport.fileLoaded'));
        } else {
          toast.error(t('importExport.fileLoadedInvalid'));
        }
      };
      reader.readAsText(file);
    }
    event.target.value = '';
  };

  const loadSampleConfig = () => {
    const sampleConfig = {
      "AccountKey": "",
      "AutoRenewLicense": true,
      "HostLicense": false,
      "Commands": {
        "CheckStats": "/stats",
        "ClaimReward": "/rewards",
        "CheckQuests": "/quests",
        "QuestDetails": "/quest",
        "CheckCompletedQuests": "/completed",
        "LinkDiscord": "/linkstats"
      },
      "General": {
        "AutoClaimRewards": true,
        "DailyWeeklyAutoWipe": true,
        "PVPKillNotification": true,
        "EnableHeadshotDetection": true,
        "DinoKillRange": 15,
        "EventTrackingRange": 33,
        "TamingEventRange": 60
      },
      "HonorSystem": {
        "Enabled": true,
        "HonorlessTime": 1800
      },
      "RandomDinoRewards": {},
      "RandomItemRewards": {},
      "RandomStackableItemRewards": {},
      "RandomCommandRewards": {},
      "GenericRewards": {
        "PreventDuplicateRewards": true,
        "MinRewards": 1,
        "MaxRewards": 4,
        "Items": []
      },
      "StatRestrictions": {
        "KillingMinimumLevel": 5,
        "TamingMinimumLevel": 5,
        "TamingAllowWildBabies": false
      },
      "CustomTracking": {
        "DinoKills": {},
        "DinoTaming": {},
        "ResourceGathering": {},
        "Crafted": {}
      },
      "BossDinos": [],
      "TamedDinosIgnoreList": [],
      "HarvestDinosIgnoreList": [],
      "Quests": [],
      "DailyQuests": [],
      "WeeklyQuests": [],
      "NameMapping": {},
      "DynamicStats": "",
      "UI": {
        "InformationBoxTitle": "Bilgi",
        "InformationBoxContent": "",
        "IncludeTimedQuestsInActive": true
      },
      "Messages": {},
      "DiscordLogging": {
        "Enabled": false,
        "KillFeedWebhook": "",
        "QuestsWebhook": ""
      },
      "Mysql": {
        "MysqlHost": "localhost",
        "MysqlUser": "root",
        "MysqlPass": "",
        "MysqlDB": "arksa_quest",
        "MysqlPort": 3306
      }
    };

    const text = JSON.stringify(sampleConfig, null, 2);
    setJsonData(text);
    setConfig(sampleConfig);
    setValidationStatus({ valid: true, message: t('importExport.validJson') });
    toast.success(t('importExport.sampleLoaded'));
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t('importExport.title')}</h1>
        <p className="text-sm text-muted-foreground mt-1">{t('importExport.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Import Section */}
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">{t('importExport.import')}</h2>
          <p className="text-sm text-muted-foreground">
            {t('importExport.importDesc')}
          </p>
          
          <div className="space-y-3">
            <label
              htmlFor="file-upload"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-border hover:border-primary bg-background hover:bg-accent/20 rounded-lg cursor-pointer transition-colors"
            >
              <Upload className="w-5 h-5" />
              <span>{t('importExport.uploadJson')}</span>
            </label>
            <input
              id="file-upload"
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="hidden"
              data-testid="file-upload-input"
            />

            <Button
              onClick={applyConfig}
              disabled={!validationStatus?.valid}
              className="w-full"
              data-testid="apply-config-btn"
            >
              <Check className="w-4 h-4 mr-2" />
              {t('importExport.apply')}
            </Button>
          </div>
        </div>

        {/* Export Section */}
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">{t('importExport.export')}</h2>
          <p className="text-sm text-muted-foreground">
            {t('importExport.exportDesc')}
          </p>
          
          <div className="space-y-3">
            <Button
              onClick={loadCurrentConfig}
              variant="outline"
              className="w-full"
              data-testid="load-current-btn"
            >
              <FileJson className="w-4 h-4 mr-2" />
              {t('importExport.showCurrentConfig')}
            </Button>

            <Button
              onClick={exportConfig}
              disabled={!jsonData && Object.keys(config).length === 0}
              className="w-full"
              data-testid="export-config-btn"
            >
              <Download className="w-4 h-4 mr-2" />
              {t('importExport.download')}
            </Button>
          </div>
        </div>

        {/* Quick Start Section */}
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">{t('importExport.quickStart')}</h2>
          <p className="text-sm text-muted-foreground">
            {t('importExport.quickStartDesc')}
          </p>
          
          <Button
            onClick={loadSampleConfig}
            variant="outline"
            className="w-full"
            data-testid="load-sample-btn"
          >
            <FileJson className="w-4 h-4 mr-2" />
            {t('importExport.loadSampleConfig')}
          </Button>

          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-xs text-muted-foreground">
              {t('importExport.currentConfigKeys')}: <span className="font-mono text-primary">{Object.keys(config).length}</span>
            </p>
          </div>
        </div>
      </div>

      {/* JSON Editor */}
      <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{t('importExport.jsonEditor')}</h2>
          {validationStatus && (
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs ${
              validationStatus.valid 
                ? 'bg-green-500/10 text-green-500' 
                : 'bg-red-500/10 text-red-500'
            }`}>
              {validationStatus.valid ? (
                <Check className="w-3 h-3" />
              ) : (
                <AlertCircle className="w-3 h-3" />
              )}
              {validationStatus.message}
            </div>
          )}
        </div>
        
        <Textarea
          value={jsonData}
          onChange={handleJsonChange}
          placeholder={t('importExport.jsonPlaceholder')}
          className="font-mono text-xs min-h-[400px] resize-y"
          data-testid="json-editor"
        />
      </div>
    </div>
  );
};

export default ImportExport;
