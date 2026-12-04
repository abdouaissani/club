import { createClient } from '@supabase/supabase-js';

const RUNTIME_CFG_KEY = 'wardenclyffe_supabase_config';

export function getSupabaseConfig() {
  const envUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

  if (envUrl && envKey && !envUrl.includes('your-project-id')) {
    return { url: envUrl, anonKey: envKey, source: 'env' };
  }

  try {
    const raw = localStorage.getItem(RUNTIME_CFG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.url && parsed?.anonKey) {
        return { url: parsed.url.trim(), anonKey: parsed.anonKey.trim(), source: 'runtime' };
      }
    }
  } catch {
    // ignore invalid localStorage
  }

  return { url: '', anonKey: '', source: 'none' };
}

export function saveRuntimeSupabaseConfig(url, anonKey) {
  if (!url || !anonKey) {
    localStorage.removeItem(RUNTIME_CFG_KEY);
  } else {
    localStorage.setItem(RUNTIME_CFG_KEY, JSON.stringify({ url: url.trim(), anonKey: anonKey.trim() }));
  }
  cachedClient = null;
}

let cachedClient = null;

export function getSupabaseClient() {
  const { url, anonKey } = getSupabaseConfig();
  if (!url || !anonKey) return null;

  if (!cachedClient) {
    cachedClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
  }
  return cachedClient;
}

export function isSupabaseConfigured() {
  const { url, anonKey } = getSupabaseConfig();
  return Boolean(url && anonKey);
}
