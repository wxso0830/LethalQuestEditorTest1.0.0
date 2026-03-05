import React, { useState } from 'react';
import { Upload, Download, FileJson, Check, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';

const ImportExport = ({ config, setConfig }) => {
  const [jsonData, setJsonData] = useState('');
  const [validationStatus, setValidationStatus] = useState(null);

  // JSON doğrulama
  const validateJson = (text) => {
    try {
      const parsed = JSON.parse(text);
      if (typeof parsed === 'object' && parsed !== null) {
        setValidationStatus({ valid: true, message: 'Geçerli JSON' });
        return parsed;
      }
      setValidationStatus({ valid: false, message: 'JSON bir obje olmalı' });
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
      toast.error('Aktif config yok');
      return;
    }
    setJsonData(JSON.stringify(config, null, 2));
    setValidationStatus({ valid: true, message: 'Geçerli JSON' });
    toast.success('Config yüklendi');
  };

  const applyConfig = () => {
    const parsed = validateJson(jsonData);
    if (parsed) {
      setConfig(parsed);
      toast.success('Config uygulandı - Şimdi diğer sayfalara gidebilirsiniz');
    } else {
      toast.error('Geçersiz JSON');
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
      toast.success('Config indirildi');
    } catch (error) {
      toast.error('Export başarısız');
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
          toast.success('Dosya yüklendi - "Uygula" ile config\'i aktif edin');
        } else {
          toast.error('Dosya yüklendi ama JSON geçersiz');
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
    setValidationStatus({ valid: true, message: 'Geçerli JSON' });
    toast.success('Örnek config yüklendi ve uygulandı');
  };

  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Import / Export</h1>
        <p className="text-sm text-muted-foreground mt-1">Config dosyalarını yönetin</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Import Bölümü */}
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">Import</h2>
          <p className="text-sm text-muted-foreground">
            Config dosyasını yükleyin veya yapıştırın
          </p>
          
          <div className="space-y-3">
            <label
              htmlFor="file-upload"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-border hover:border-primary bg-background hover:bg-accent/20 rounded-lg cursor-pointer transition-colors"
            >
              <Upload className="w-5 h-5" />
              <span>JSON Dosyası Yükle</span>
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
              Uygula
            </Button>
          </div>
        </div>

        {/* Export Bölümü */}
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">Export</h2>
          <p className="text-sm text-muted-foreground">
            Config'i JSON olarak indirin
          </p>
          
          <div className="space-y-3">
            <Button
              onClick={loadCurrentConfig}
              variant="outline"
              className="w-full"
              data-testid="load-current-btn"
            >
              <FileJson className="w-4 h-4 mr-2" />
              Mevcut Config'i Göster
            </Button>

            <Button
              onClick={exportConfig}
              disabled={!jsonData && Object.keys(config).length === 0}
              className="w-full"
              data-testid="export-config-btn"
            >
              <Download className="w-4 h-4 mr-2" />
              İndir
            </Button>
          </div>
        </div>

        {/* Hızlı Başlangıç */}
        <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-xl font-semibold">Hızlı Başlangıç</h2>
          <p className="text-sm text-muted-foreground">
            Örnek config ile başlayın
          </p>
          
          <Button
            onClick={loadSampleConfig}
            variant="outline"
            className="w-full"
            data-testid="load-sample-btn"
          >
            <FileJson className="w-4 h-4 mr-2" />
            Örnek Config Yükle
          </Button>

          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-xs text-muted-foreground">
              Mevcut config sayısı: <span className="font-mono text-primary">{Object.keys(config).length}</span> anahtar
            </p>
          </div>
        </div>
      </div>

      {/* JSON Editor */}
      <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">JSON Editor</h2>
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
          placeholder={`Config JSON'ınızı buraya yapıştırın veya dosya yükleyin...

Örnek:
{
  "AccountKey": "YOUR_KEY",
  "Commands": { ... },
  "General": { ... },
  ...
}`}
          className="font-mono text-xs min-h-[400px] resize-y"
          data-testid="json-editor"
        />
      </div>
    </div>
  );
};

export default ImportExport;
