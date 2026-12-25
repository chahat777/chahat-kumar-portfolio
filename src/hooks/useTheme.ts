import { useCallback, useEffect, useState } from 'react';

export type ResolvedTheme = 'dark' | 'light';

const STORAGE_KEY = 'color-scheme';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readMetaScheme(): 'light' | 'dark' | 'light dark' {
  if (typeof document === 'undefined') return 'dark';
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const value = meta?.content;
  if (value === 'light' || value === 'dark' || value === 'light dark') return value;
  return 'dark';
}

function resolveScheme(scheme: 'light' | 'dark' | 'light dark'): ResolvedTheme {
  return scheme === 'light dark' ? getSystemTheme() : scheme;
}

function syncThemeColorMeta(resolved: ResolvedTheme) {
  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.content = resolved === 'dark' ? '#080A10' : '#F6F8FD';
  }
}

export function useTheme() {
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveScheme(readMetaScheme())
  );

  const applyScheme = useCallback((scheme: 'light' | 'dark' | 'light dark') => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = scheme;
    }
    const resolved = resolveScheme(scheme);
    setResolvedTheme(resolved);
    syncThemeColorMeta(resolved);
  }, []);

  useEffect(() => {
    syncThemeColorMeta(resolveScheme(readMetaScheme()));

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      if (readMetaScheme() === 'light dark') {
        const next = getSystemTheme();
        setResolvedTheme(next);
        syncThemeColorMeta(next);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const val = event.newValue;
      applyScheme(val === 'light' || val === 'dark' ? val : 'dark');
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    window.addEventListener('storage', handleStorage);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, [applyScheme]);

  const toggleTheme = useCallback(() => {
    const current = resolveScheme(readMetaScheme());
    const target: ResolvedTheme = current === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Storage unavailable — still apply in memory
    }
    applyScheme(target);
  }, [applyScheme]);

  return { resolvedTheme, toggleTheme };
}
