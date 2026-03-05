// Language context for multi-language support
import React, { createContext, useContext, useState, useEffect } from 'react';

// Available languages
export const LANGUAGES = {
  'en-US': { name: 'English', flag: '🇺🇸' },
  'tr-TR': { name: 'Türkçe', flag: '🇹🇷' },
};

// Default language
export const DEFAULT_LANGUAGE = 'en-US';

// Context
const LanguageContext = createContext();

// Provider
export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('app-language');
    return saved && LANGUAGES[saved] ? saved : DEFAULT_LANGUAGE;
  });
  
  const [translations, setTranslations] = useState({});

  // Load translations
  useEffect(() => {
    const loadTranslations = async () => {
      try {
        const module = await import(`./locales/${language}.js`);
        setTranslations(module.default);
      } catch (error) {
        console.error(`Failed to load translations for ${language}`, error);
        // Fallback to English
        if (language !== DEFAULT_LANGUAGE) {
          const fallback = await import(`./locales/${DEFAULT_LANGUAGE}.js`);
          setTranslations(fallback.default);
        }
      }
    };
    loadTranslations();
  }, [language]);

  // Save language preference
  useEffect(() => {
    localStorage.setItem('app-language', language);
  }, [language]);

  // Translation function
  const t = (key, params = {}) => {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        value = undefined;
        break;
      }
    }
    
    if (value === undefined) {
      // Return key if translation not found
      return key;
    }
    
    // Replace parameters
    if (typeof value === 'string' && Object.keys(params).length > 0) {
      return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
        return params[paramKey] !== undefined ? params[paramKey] : match;
      });
    }
    
    return value;
  };

  const value = {
    language,
    setLanguage,
    t,
    languages: LANGUAGES,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

// Hook
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
