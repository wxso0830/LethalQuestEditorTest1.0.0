# Lethal Quests Config Editor - PRD

## Orijinal Problem Statement
Ark: Survival Evolved ve Ark: Survival Ascended oyunları için bir plugin'in `config.json` dosyasını düzenlemek için masaüstü (Electron) uygulama. Kullanıcı dostu, hızlı ve sağlam bir editör.

## Hedef Kullanıcılar
- Ark sunucu yöneticileri
- Plugin konfigürasyon editörüne ihtiyaç duyan Türk oyuncu topluluğu

## Teknoloji Stack
- **Frontend**: React.js + Tailwind CSS + Shadcn/UI
- **Desktop Framework**: Electron (IPC ile dosya işlemleri)
- **State Management**: React Hooks (useState, useEffect) + LanguageContext (i18n)
- **Build**: electron-builder
- **i18n**: Custom LanguageContext + JSON locale files

## Tamamlanan Özellikler (Aralık 2025)

### 1. UI/UX
- [x] Siyah/Sarı tema
- [x] Karanlık/Aydınlık mod geçişi
- [x] "LG ✦" logosu
- [x] Responsive sidebar
- [x] Toast bildirimleri

### 2. Çoklu Dil Desteği (i18n) - YENİ ✓
- [x] LanguageContext ve LanguageProvider
- [x] useLanguage hook
- [x] İngilizce (en-US) - varsayılan dil
- [x] Türkçe (tr-TR) - tam çeviri
- [x] Header'da dil seçici (globe ikonu)
- [x] Dil tercihi localStorage'da saklanır
- [x] Tüm sayfalar ve bileşenler çevrildi:
  - Dashboard
  - General Settings
  - Rewards
  - Quests
  - Tracking
  - Messages
  - Settings Page
  - Import/Export

### 3. Wiki Browser & Blueprint Seçici
- [x] 86 dino blueprint veritabanı
- [x] 90+ item blueprint veritabanı
- [x] Kategorilere göre gruplama (Kolay, Orta, Zor, Tek, Boss, vb.)
- [x] Arama özelliği
- [x] Blueprint önizleme kartları

### 4. Rewards Sayfası
- [x] RandomDinoRewards tier yönetimi
- [x] RandomItemRewards tier yönetimi
- [x] RandomStackableItemRewards tier yönetimi
- [x] RandomCommandRewards tier yönetimi
- [x] GenericRewards ayarları
- [x] Collapsible tier'lar (açılıp kapanabilir)
- [x] Blueprint kartları ile görsel liste
- [x] Wiki'den dino/item seçimi

### 5. Tracking Sayfası
- [x] CustomTracking 8 kategori:
  - DinoKills
  - DinoTaming
  - ResourceGathering
  - Crafted
  - AutoBases
  - ServerEvents
  - StructuresDestroyed
  - KillsByWeaponTypeDistance
- [x] Entry ekleme/silme
- [x] Blueprint listesi yönetimi
- [x] BossDinos listesi
- [x] Ignore listleri (Tamed, Harvest, WildKill, KillLevel, TameLevel)

### 6. Quests Sayfası
- [x] Ana Görevler (Quests)
- [x] Günlük Görevler (DailyQuests)
- [x] Haftalık Görevler (WeeklyQuests)
- [x] Görev ekleme/düzenleme modal
- [x] Gereksinimler (Requirements) yönetimi
- [x] Ödüller (Rewards) yönetimi
- [x] Wiki'den item/dino seçimi
- [x] Random pool referansları (RandomItemRewards:Tier1)

### 7. General Settings Sayfası
- [x] Lisans ayarları (AccountKey, AutoRenew, HostLicense)
- [x] Komutlar (Commands)
- [x] Genel ayarlar (AutoClaimRewards, PVPKillNotification, vb.)
- [x] Honor Sistemi
- [x] ForcedKillRangeDinos

### 8. Settings Sayfası
- [x] MySQL bağlantı ayarları
- [x] UI ayarları (InformationBox, Tables, Stats)
- [x] Discord Logging (Webhooks)
- [x] Name Mapping
- [x] Dynamic Stats
- [x] Stat Restrictions

### 9. Messages Sayfası
- [x] Sistem mesajları
- [x] PVP mesajları
- [x] Honor mesajları
- [x] Görev mesajları
- [x] Ödül mesajları
- [x] Görüntüleme mesajları
- [x] Bildirim ayarları (NotificationType, Color, Scale, DisplayTime)

### 10. Import/Export Sayfası
- [x] JSON dosya yükleme
- [x] JSON export
- [x] JSON doğrulama
- [x] Örnek config yükleme
- [x] Mevcut config görüntüleme

### 11. Dashboard İyileştirmeleri
- [x] Config yüklenmemişken istatistikler 0 gösteriyor
- [x] Config props'dan doğru hesaplama

## Bekleyen Görevler

### P0 - Kritik (Electron Build)
- [ ] Stabil package.json bağımlılıkları
- [ ] Build script'leri (.bat dosyaları)
- [ ] Kullanıcının Windows'ta build yapabilmesi için talimatlar

### P1 - Önemli
- [ ] Config yüklenene kadar UI'ı devre dışı bırakma (Electron'da)
- [ ] Global Save butonu tam fonksiyonellik
- [ ] Auto-save özelliği

### P2 - İyileştirmeler
- [ ] Dino/item görselleri (Ark Wiki'den)
- [ ] Daha kapsamlı blueprint veritabanı
- [ ] Doğrulama kuralları (validation)
- [ ] Yeni dil ekleme kolaylığı

## Config Yapısı
```json
{
  "AccountKey": "",
  "AutoRenewLicense": true,
  "HostLicense": false,
  "Commands": { ... },
  "General": { ... },
  "HonorSystem": { ... },
  "DiscordLogging": { ... },
  "BossDinos": [],
  "RandomDinoRewards": { "Tier1": [], "Tier2": [], "Tier3": [] },
  "RandomItemRewards": { ... },
  "RandomStackableItemRewards": { ... },
  "RandomCommandRewards": { ... },
  "GenericRewards": { ... },
  "StatRestrictions": { ... },
  "CustomTracking": { ... },
  "TamedDinosIgnoreList": [],
  "HarvestDinosIgnoreList": [],
  "WildDinosKillIgnoreList": [],
  "KillingMinimumLevelIngoreList": [],
  "TamingMinimumLevelIngoreList": [],
  "Quests": [],
  "DailyQuests": [],
  "WeeklyQuests": [],
  "NameMapping": { ... },
  "DynamicStats": "",
  "TribeScoreFormula": "",
  "UI": { ... },
  "Messages": { ... },
  "Mysql": { ... }
}
```

## Dosya Yapısı
```
/app/frontend/
├── src/
│   ├── components/
│   │   ├── ui/ (shadcn components)
│   │   ├── BlueprintSelector.jsx
│   │   ├── WikiBrowser.jsx
│   │   └── LanguageSelector.jsx  # YENİ
│   ├── i18n/                      # YENİ
│   │   ├── LanguageContext.jsx
│   │   └── locales/
│   │       ├── en-US.js
│   │       └── tr-TR.js
│   ├── data/
│   │   └── arkData.js (dino/item veritabanı)
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── GeneralSettings.jsx
│   │   ├── Rewards.jsx
│   │   ├── Quests.jsx
│   │   ├── Tracking.jsx
│   │   ├── Messages.jsx
│   │   ├── SettingsPage.jsx
│   │   └── ImportExport.jsx
│   └── App.js
├── main.js (Electron main process)
├── preload.js (Electron IPC)
└── package.json
```

## Yeni Dil Ekleme Rehberi
1. `/app/frontend/src/i18n/locales/` altında yeni dosya oluştur (ör: `de-DE.js`)
2. `en-US.js` şablonunu kopyala ve çevirileri yap
3. `LanguageContext.jsx` dosyasında yeni dili import et ve `LANGUAGES` array'ine ekle
4. Uygulama otomatik olarak yeni dili gösterecektir

## Notlar
- Web versiyonu olarak test edilebilir durumda
- Electron build için kullanıcının yerel makinesinde çalıştırması gerekiyor
- Wiki browser 86 dino ve 90+ item içeriyor
- Dil tercihi localStorage'da saklanır ve sayfa yenilense de korunur
