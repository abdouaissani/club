import { DEFAULT_REAL_DATA } from '../data/seed.js';
import { getSupabaseClient, isSupabaseConfigured } from './supabaseClient.js';

const STORAGE_KEY = 'wardenclyffe_real_db_v2';
const LOCAL_SYNC_API = 'http://localhost:5173/api/db';

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeDB(parsed) {
  return {
    siteContent: { ...DEFAULT_REAL_DATA.siteContent, ...(parsed?.siteContent || {}) },
    members: Array.isArray(parsed?.members) ? parsed.members : [],
    projects: Array.isArray(parsed?.projects) ? parsed.projects : [],
    events: Array.isArray(parsed?.events) ? parsed.events : [],
    joinRequests: Array.isArray(parsed?.joinRequests) ? parsed.joinRequests : [],
  };
}

async function loadLocalDB() {
  try {
    const res = await fetch(LOCAL_SYNC_API, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (!data.empty) {
        const norm = normalizeDB(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(norm));
        return norm;
      }
    }
  } catch {
    // fallback to localStorage if API not reachable
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeDB(JSON.parse(raw));
  } catch {
    // ignore
  }
  const initial = clone(DEFAULT_REAL_DATA);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

async function saveLocalDB(db) {
  const norm = normalizeDB(db);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(norm));
  try {
    await fetch(LOCAL_SYNC_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(norm),
    });
  } catch {
    // ignore if offline
  }
}

function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export async function getSiteContent() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('site_content')
      .select('*')
      .eq('id', 'main')
      .maybeSingle();
    if (!error && data) return data;
  }
  return (await loadLocalDB()).siteContent;
}

export async function getMembers() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (!error && Array.isArray(data)) return data;
  }
  return (await loadLocalDB()).members;
}

export async function getProjects() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && Array.isArray(data)) return data;
  }
  return (await loadLocalDB()).projects;
}

export async function getEvents() {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: false });
    if (!error && Array.isArray(data)) return data;
  }
  return (await loadLocalDB()).events;
}

export async function submitJoinRequest(payload) {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from('join_requests').insert({
      full_name: payload.full_name,
      email: payload.email,
      academic_level: payload.academic_level || '',
      preferred_domain: payload.preferred_domain || 'Electronics',
      skills: payload.skills || '',
      motivation: payload.motivation,
      status: 'pending',
    });
    if (error) throw error;
    return { ok: true, mode: 'supabase' };
  }

  const db = await loadLocalDB();
  db.joinRequests.unshift({
    ...payload,
    id: makeId('req'),
    status: 'pending',
    created_at: new Date().toISOString(),
  });
  await saveLocalDB(db);
  return { ok: true, mode: 'local' };
}

export function getSyncModeLabel() {
  return isSupabaseConfigured() ? 'SUPABASE LIVE SYNC' : 'LOCAL SYNC ACTIVE';
}
