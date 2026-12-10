'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { dictionaries, type Dictionary, type Locale } from './translations';

const STORAGE_KEY = 'portfolio-locale';

type I18nContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    toggleLocale: () => void;
    t: Dictionary;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>('en');

    useEffect(() => {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === 'cs' || stored === 'en') {
            setLocaleState(stored);
            return;
        }

        if (navigator.language.toLowerCase().startsWith('cs')) {
            setLocaleState('cs');
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = locale === 'cs' ? 'cs' : 'en';
        window.localStorage.setItem(STORAGE_KEY, locale);
    }, [locale]);

    const setLocale = useCallback((next: Locale) => {
        setLocaleState(next);
    }, []);

    const toggleLocale = useCallback(() => {
        setLocaleState((prev) => (prev === 'en' ? 'cs' : 'en'));
    }, []);

    const value = useMemo(
        () => ({
            locale,
            setLocale,
            toggleLocale,
            t: dictionaries[locale],
        }),
        [locale, setLocale, toggleLocale],
    );

    return (
        <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
    );
}

export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx) {
        throw new Error('useI18n must be used within LanguageProvider');
    }
    return ctx;
}
