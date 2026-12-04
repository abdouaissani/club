import { createIcons, icons } from 'lucide';
import gsap from 'gsap';
import { LabScene } from './three/LabScene.js';
import { audioEngine } from './services/audioEngine.js';
import { CLUB_DOMAINS, DEFAULT_REAL_DATA, makeHoloBanner } from './data/seed.js';
import {
  getSiteContent,
  getMembers,
  getProjects,
  getEvents,
  submitJoinRequest,
} from './services/store.js';
import { isSupabaseConfigured } from './services/supabaseClient.js';
import { getSavedLang, setSavedLang, t, getDomainCopy } from './i18n/translations.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const state = {
  lang: getSavedLang(),
  currentRoom: 0,
  siteContent: null,
  members: [],
  projects: [],
  events: [],
  selectedDomainIdx: 0,
  memberFilter: 'All',
  projectFilter: 'All',
  eventFilter: 'All',
  countersAnimated: false,
  eventMode: {
    open: false,
    slideIndex: 0,
    autoPlay: true,
    timerId: null,
    slides: [],
  },
};

let labScene = null;
let programmaticScrollUntil = 0;

function refreshIcons() {
  createIcons({ icons });
}

function localizedOrCustom(currentVal, defaultEnVal, i18nKey) {
  if (!currentVal || String(currentVal).trim() === String(defaultEnVal).trim()) {
    return t(state.lang, i18nKey);
  }
  return currentVal;
}

function applyLanguage(lang) {
  state.lang = setSavedLang(lang);
  document.title = t(state.lang, 'page_title');
  labScene?.setLanguage(state.lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(state.lang, el.dataset.i18n);
  });

  // Side rail tooltips
  document.querySelectorAll('.rail-dot').forEach((dot) => {
    const idx = Number(dot.dataset.room);
    dot.setAttribute('data-label', t(state.lang, `rail_${idx}`));
  });

  // Join form domain dropdown options & placeholders
  const domainSelect = document.getElementById('join-domain');
  if (domainSelect) {
    [...domainSelect.options].forEach((opt) => {
      const copy = getDomainCopy(state.lang, opt.value);
      if (copy) opt.textContent = copy.name;
    });
  }
  const phMap = {
    'join-name': 'ph_name',
    'join-email': 'ph_email',
    'join-level': 'ph_level',
    'join-skills': 'ph_skills',
    'join-motivation': 'ph_motivation',
  };
  Object.entries(phMap).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('placeholder', t(state.lang, key));
  });

  // Update telemetry bar
  setActiveRoomUI(state.currentRoom);
  const syncEl = document.getElementById('telemetry-sync-mode');
  if (syncEl) {
    syncEl.textContent = t(state.lang, isSupabaseConfigured() ? 'sync_supabase' : 'sync_local');
  }

  // Event mode pause/resume button label
  const autoBtn = document.getElementById('event-autoplay-btn');
  if (autoBtn) {
    autoBtn.textContent = state.eventMode.autoPlay ? t(state.lang, 'pause_cycle') : t(state.lang, 'resume_cycle');
  }

  renderSiteContent();
  updateSoundButtonUI(audioEngine.enabled);
  renderDomains();
  renderMembers();
  renderProjects();
  renderEvents();
  if (state.eventMode.open) {
    buildEventSlides();
    renderEventSlide();
  }
  refreshIcons();
}

function setActiveRoomUI(roomIndex) {
  state.currentRoom = roomIndex;
  document.querySelectorAll('.hud-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.room) === roomIndex);
  });
  document.querySelectorAll('.rail-dot').forEach((dot) => {
    dot.classList.toggle('active', Number(dot.dataset.room) === roomIndex);
  });
  const telemetryEl = document.getElementById('telemetry-room-name');
  if (telemetryEl) {
    telemetryEl.textContent = t(state.lang, `chamber_${roomIndex}`);
  }
}

function navigateToRoom(roomIndex) {
  const section = document.getElementById(`room-${roomIndex}`);
  if (!section) return;
  audioEngine.playNavPulse();
  labScene?.goToRoom(roomIndex);
  setActiveRoomUI(roomIndex);
  if (roomIndex === 1) {
    animateCounters();
  }
  programmaticScrollUntil = Date.now() + 500;
  window.scrollTo({ top: section.offsetTop, behavior: 'auto' });

  const mobileNav = document.getElementById('hud-nav');
  mobileNav?.classList.remove('mobile-open');
}

function animateCounters() {
  if (state.countersAnimated || !state.siteContent) return;
  state.countersAnimated = true;

  const stats = state.siteContent.stats || {};
  const targets = {
    members: state.members.length || Number(stats.members) || 0,
    projects: state.projects.length || Number(stats.projects) || 0,
    workshops: state.events.length || Number(stats.workshops) || 0,
    domains: Number(stats.domains ?? 7) || 7,
  };

  document.querySelectorAll('[data-counter]').forEach((el) => {
    const key = el.dataset.counter;
    const targetVal = targets[key] ?? 0;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: targetVal,
      duration: 1.3,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = Math.round(obj.val).toString();
      },
    });
  });
}

function renderSiteContent() {
  const c = state.siteContent;
  if (!c) return;
  const def = DEFAULT_REAL_DATA.siteContent;

  document.getElementById('hud-club-name').textContent = c.club_name || 'WARDENCLYFFE';
  document.getElementById('hud-club-tagline').textContent = localizedOrCustom(c.tagline, def.tagline, 'default_tagline');
  document.getElementById('hero-club-name').textContent = c.club_name || 'WARDENCLYFFE';
  document.getElementById('hero-tagline').textContent = localizedOrCustom(c.tagline, def.tagline, 'default_tagline');
  document.getElementById('hero-slogan-1').textContent = localizedOrCustom(c.slogan_primary, def.slogan_primary, 'default_slogan_1');
  document.getElementById('hero-slogan-2').textContent = localizedOrCustom(c.slogan_secondary, def.slogan_secondary, 'default_slogan_2');
  document.getElementById('about-title').textContent = localizedOrCustom(c.about_title, def.about_title, 'default_about_title');
  document.getElementById('about-description').textContent = localizedOrCustom(c.about_description, def.about_description, 'default_about_desc');
  document.getElementById('about-mission').textContent = localizedOrCustom(c.mission, def.mission, 'default_mission');
  document.getElementById('about-vision').textContent = localizedOrCustom(c.vision, def.vision, 'default_vision');
  document.getElementById('contact-email').textContent = c.contact_email || 'wardenclyffetowerclub@gmail.com';
  document.getElementById('contact-location').textContent = localizedOrCustom(c.location, def.location, 'default_location');

  const valuesWrap = document.getElementById('about-values');
  const rawValues = Array.isArray(c.values) ? c.values : [];
  const isDefaultValues =
    rawValues.length === def.values.length && rawValues.every((v, i) => v === def.values[i]);
  const displayValues = isDefaultValues ? t(state.lang, 'default_values') : rawValues;
  valuesWrap.innerHTML = displayValues
    .map((val) => `<span class="badge">${escapeHtml(val)}</span>`)
    .join('');
}

function renderDomains() {
  const grid = document.getElementById('domains-grid');
  const detail = document.getElementById('domain-detail-panel');

  grid.innerHTML = CLUB_DOMAINS.map((d, idx) => {
    const copy = getDomainCopy(state.lang, d.id);
    return `
    <div class="domain-card ${idx === state.selectedDomainIdx ? 'active' : ''}" data-domain-idx="${idx}" role="button" tabindex="0">
      <div class="domain-icon-wrap" style="border-color:${d.accent};color:${d.accent}">
        <i data-lucide="${d.icon}" style="width:20px;height:20px"></i>
      </div>
      <h3>${escapeHtml(copy.name)}</h3>
      <p>${escapeHtml(copy.summary)}</p>
    </div>
  `;
  }).join('');

  const active = CLUB_DOMAINS[state.selectedDomainIdx] || CLUB_DOMAINS[0];
  const activeCopy = getDomainCopy(state.lang, active.id);
  detail.innerHTML = `
    <span class="badge" style="border-color:${active.accent};color:${active.accent}">
      SECTOR 0${state.selectedDomainIdx + 1} // ${escapeHtml(t(state.lang, 'active_node'))}
    </span>
    <h3>${escapeHtml(activeCopy.name)}</h3>
    <p>${escapeHtml(activeCopy.details)}</p>
    <div class="mono" style="font-size:0.74rem;color:var(--text-dim);margin-top:1.2rem;letter-spacing:0.08em">
      ${escapeHtml(t(state.lang, 'lab_stack'))}
    </div>
    <div class="domain-tools-list">
      ${activeCopy.tools.map((tool) => `<span class="skill-tag">${escapeHtml(tool)}</span>`).join('')}
    </div>
  `;

  grid.querySelectorAll('.domain-card').forEach((card) => {
    const select = () => {
      const idx = Number(card.dataset.domainIdx);
      state.selectedDomainIdx = idx;
      audioEngine.playNavPulse();
      labScene?.highlightDomain(idx);
      renderDomains();
      refreshIcons();
    };
    card.addEventListener('click', select);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        select();
      }
    });
  });
}

function localizeDomainName(domainId) {
  return getDomainCopy(state.lang, domainId)?.name || domainId;
}

function localizeStatus(status) {
  const key = `status_${status}`;
  const translated = t(state.lang, key);
  return translated === key ? status : translated;
}

function localizeCategory(cat) {
  const key = `cat_${cat}`;
  const translated = t(state.lang, key);
  return translated === key ? cat : translated;
}

function renderMembers() {
  const filterBar = document.getElementById('members-filter-bar');
  const grid = document.getElementById('members-grid');

  if (!state.members.length) {
    filterBar.innerHTML = '';
    grid.innerHTML = `
      <div class="glass-panel empty-state-panel" style="grid-column:1/-1">
        <div class="empty-state-icon"><i data-lucide="users" style="width:24px;height:24px"></i></div>
        <h3 style="margin:0;font-family:var(--font-display)">${escapeHtml(t(state.lang, 'members_empty_title'))}</h3>
        <p style="margin:0;max-width:540px;color:var(--text-muted);line-height:1.6">
          ${escapeHtml(t(state.lang, 'members_empty_desc'))}
        </p>
      </div>
    `;
    return;
  }

  const domains = ['All', ...new Set(state.members.map((m) => m.domain).filter(Boolean))];
  filterBar.innerHTML = domains
    .map((d) => {
      const label = d === 'All' ? t(state.lang, 'filter_all') : localizeDomainName(d);
      return `<button class="filter-chip ${state.memberFilter === d ? 'active' : ''}" data-filter="${escapeHtml(d)}">${escapeHtml(label)}</button>`;
    })
    .join('');

  filterBar.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.memberFilter = btn.dataset.filter;
      audioEngine.playNavPulse();
      renderMembers();
    });
  });

  const filtered =
    state.memberFilter === 'All'
      ? state.members
      : state.members.filter((m) => m.domain === state.memberFilter);

  grid.innerHTML = filtered
    .map((m) => {
      const skills = Array.isArray(m.skills) ? m.skills : [];
      const genderLabel = m.gender === 'female' ? t(state.lang, 'gender_female') : t(state.lang, 'gender_male');
      return `
      <article class="glass-panel member-card">
        <div class="member-head">
          <img class="member-avatar" src="${escapeHtml(m.avatar_url || '')}" alt="${escapeHtml(m.name)}" loading="lazy" />
          <div>
            <h3 class="member-name">${escapeHtml(m.name)}</h3>
            <div class="member-role">${escapeHtml(m.role)}</div>
          </div>
        </div>
        <div class="member-specialty">${escapeHtml(m.specialty)}</div>
        ${m.bio ? `<p style="margin:0;font-size:0.84rem;color:var(--text-muted);line-height:1.5">${escapeHtml(m.bio)}</p>` : ''}
        <div class="skills-wrap">
          <span class="badge purple">${escapeHtml(localizeDomainName(m.domain || 'Innovation'))}</span>
          <span class="badge">${escapeHtml(genderLabel)}</span>
          ${m.is_core_member ? `<span class="badge success">${escapeHtml(t(state.lang, 'core_badge'))}</span>` : ''}
          ${skills.map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')}
        </div>
      </article>
    `;
    })
    .join('');
}

function openProjectModal(projectId) {
  const project = state.projects.find((p) => p.id === projectId);
  if (!project) return;

  audioEngine.playNavPulse();
  const modal = document.getElementById('project-modal');
  const content = document.getElementById('project-modal-content');
  const stack = Array.isArray(project.tech_stack) ? project.tech_stack : [];

  const mediaHtml = project.video_url
    ? `<video class="modal-media" src="${escapeHtml(project.video_url)}" controls playsinline></video>`
    : `<img class="modal-media" src="${escapeHtml(project.image_url || makeHoloBanner(project.title, project.domain))}" alt="${escapeHtml(project.title)}" />`;

  content.innerHTML = `
    ${mediaHtml}
    <div style="display:flex;align-items:center;gap:0.6rem;flex-wrap:wrap;margin-bottom:0.65rem">
      <span class="badge">${escapeHtml(localizeDomainName(project.domain))}</span>
      <span class="badge success">${escapeHtml(localizeStatus(project.status))}</span>
      ${project.lead_member ? `<span class="mono" style="font-size:0.78rem;color:var(--text-muted)">${escapeHtml(t(state.lang, 'modal_lead'))} ${escapeHtml(project.lead_member)}</span>` : ''}
    </div>
    <h2 id="modal-project-title" style="margin:0 0 0.75rem;font-family:var(--font-display)">${escapeHtml(project.title)}</h2>
    <p style="color:var(--pure-white);line-height:1.65;margin:0 0 0.85rem">${escapeHtml(project.summary)}</p>
    <p style="color:var(--text-muted);line-height:1.7;margin:0 0 1.25rem">${escapeHtml(project.details || project.summary)}</p>
    <div class="mono" style="font-size:0.74rem;color:var(--text-dim);margin-bottom:0.5rem">${escapeHtml(t(state.lang, 'modal_stack'))}</div>
    <div class="skills-wrap" style="margin-bottom:1.2rem">
      ${stack.map((tech) => `<span class="skill-tag">${escapeHtml(tech)}</span>`).join('')}
    </div>
    ${
      project.demo_url
        ? `<a href="${escapeHtml(project.demo_url)}" target="_blank" rel="noopener noreferrer" class="cyber-btn primary">${escapeHtml(t(state.lang, 'modal_open_link'))}</a>`
        : ''
    }
  `;

  modal.classList.add('open');
  refreshIcons();
}

function renderProjects() {
  const filterBar = document.getElementById('projects-filter-bar');
  const grid = document.getElementById('projects-grid');

  if (!state.projects.length) {
    filterBar.innerHTML = '';
    grid.innerHTML = `
      <div class="glass-panel empty-state-panel" style="grid-column:1/-1">
        <div class="empty-state-icon"><i data-lucide="cpu" style="width:24px;height:24px"></i></div>
        <h3 style="margin:0;font-family:var(--font-display)">${escapeHtml(t(state.lang, 'projects_empty_title'))}</h3>
        <p style="margin:0;max-width:540px;color:var(--text-muted);line-height:1.6">
          ${escapeHtml(t(state.lang, 'projects_empty_desc'))}
        </p>
      </div>
    `;
    return;
  }

  const domains = ['All', ...new Set(state.projects.map((p) => p.domain).filter(Boolean))];
  filterBar.innerHTML = domains
    .map((d) => {
      const label = d === 'All' ? t(state.lang, 'filter_all') : localizeDomainName(d);
      return `<button class="filter-chip ${state.projectFilter === d ? 'active' : ''}" data-filter="${escapeHtml(d)}">${escapeHtml(label)}</button>`;
    })
    .join('');

  filterBar.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectFilter = btn.dataset.filter;
      audioEngine.playNavPulse();
      renderProjects();
    });
  });

  const filtered =
    state.projectFilter === 'All'
      ? state.projects
      : state.projects.filter((p) => p.domain === state.projectFilter);

  grid.innerHTML = filtered
    .map((p) => {
      const stack = Array.isArray(p.tech_stack) ? p.tech_stack.slice(0, 4) : [];
      const thumb = p.image_url || makeHoloBanner(p.title, p.domain);
      return `
      <article class="glass-panel project-card">
        <div class="project-thumb-wrap">
          <img src="${escapeHtml(thumb)}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <span class="badge success project-status-badge">${escapeHtml(localizeStatus(p.status || 'Active'))}</span>
        </div>
        <div class="project-body">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem">
            <span class="badge purple">${escapeHtml(localizeDomainName(p.domain))}</span>
            ${p.lead_member ? `<span class="mono" style="font-size:0.72rem;color:var(--text-muted)">${escapeHtml(p.lead_member)}</span>` : ''}
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
          <div class="skills-wrap">
            ${stack.map((tech) => `<span class="skill-tag">${escapeHtml(tech)}</span>`).join('')}
          </div>
          <div class="project-footer">
            <button class="cyber-btn ghost" style="width:100%" data-project-id="${escapeHtml(p.id)}">
              <i data-lucide="scan-eye" style="width:15px;height:15px"></i>
              ${escapeHtml(t(state.lang, 'inspect_btn'))}
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join('');

  grid.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.projectId));
  });
}

function renderEvents() {
  const filterBar = document.getElementById('events-filter-bar');
  const grid = document.getElementById('events-grid');

  if (!state.events.length) {
    filterBar.innerHTML = '';
    grid.innerHTML = `
      <div class="glass-panel empty-state-panel" style="grid-column:1/-1">
        <div class="empty-state-icon"><i data-lucide="calendar" style="width:24px;height:24px"></i></div>
        <h3 style="margin:0;font-family:var(--font-display)">${escapeHtml(t(state.lang, 'events_empty_title'))}</h3>
        <p style="margin:0;max-width:540px;color:var(--text-muted);line-height:1.6">
          ${escapeHtml(t(state.lang, 'events_empty_desc'))}
        </p>
      </div>
    `;
    return;
  }

  const categories = ['All', 'Workshop', 'Competition', 'Training', 'Event'];
  filterBar.innerHTML = categories
    .map((cat) => {
      const label = cat === 'All' ? t(state.lang, 'filter_all') : localizeCategory(cat);
      return `<button class="filter-chip ${state.eventFilter === cat ? 'active' : ''}" data-filter="${cat}">${escapeHtml(label)}</button>`;
    })
    .join('');

  filterBar.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.eventFilter = btn.dataset.filter;
      audioEngine.playNavPulse();
      renderEvents();
    });
  });

  const filtered =
    state.eventFilter === 'All'
      ? state.events
      : state.events.filter((e) => e.category === state.eventFilter);

  grid.innerHTML = filtered
    .map((e) => {
      const media = e.media_url || makeHoloBanner(e.title, e.category);
      const mediaTag =
        e.media_type === 'video' && e.media_url
          ? `<video src="${escapeHtml(e.media_url)}" controls muted playsinline></video>`
          : `<img src="${escapeHtml(media)}" alt="${escapeHtml(e.title)}" loading="lazy" />`;

      return `
      <article class="glass-panel event-card">
        <div class="event-media">${mediaTag}</div>
        <div class="event-body">
          <div class="event-meta">
            <span class="badge">${escapeHtml(localizeCategory(e.category))}</span>
            <span>${escapeHtml(e.event_date)}</span>
          </div>
          <h3>${escapeHtml(e.title)}</h3>
          <p>${escapeHtml(e.description)}</p>
          <div class="mono" style="font-size:0.74rem;color:var(--text-dim);margin-top:auto;padding-top:0.4rem">
            ${escapeHtml(e.location || t(state.lang, 'default_location'))}
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

// ============================================================================
// FULLSCREEN EVENT PRESENTATION MODE
// ============================================================================
function buildEventSlides() {
  const c = state.siteContent || {};
  const def = DEFAULT_REAL_DATA.siteContent;
  const stats = c.stats || {};
  const membersCount = state.members.length || Number(stats.members) || 0;
  const projectsCount = state.projects.length || Number(stats.projects) || 0;
  const eventsCount = state.events.length || Number(stats.workshops) || 0;

  const tagline = localizedOrCustom(c.tagline, def.tagline, 'default_tagline');
  const slogan1 = localizedOrCustom(c.slogan_primary, def.slogan_primary, 'default_slogan_1');
  const aboutDesc = localizedOrCustom(c.about_description, def.about_description, 'default_about_desc');
  const metaLine = t(state.lang, 'event_stats_line')
    .replace('{m}', membersCount)
    .replace('{p}', projectsCount)
    .replace('{e}', eventsCount);

  const slides = [
    {
      kicker: t(state.lang, 'event_overview_kicker'),
      title: `${c.club_name || 'WARDENCLYFFE'} — ${tagline}`,
      body: `${slogan1} ${aboutDesc}`,
      meta: metaLine,
      mediaUrl: makeHoloBanner(c.club_name || 'WARDENCLYFFE', tagline),
    },
  ];

  state.projects.slice(0, 3).forEach((p) => {
    slides.push({
      kicker: `${t(state.lang, 'event_lab_kicker')} // ${localizeDomainName(p.domain)}`,
      title: p.title,
      body: p.details || p.summary,
      meta: `${t(state.lang, 'modal_lead')} ${p.lead_member || 'WARDENCLYFFE'} • ${t(state.lang, 'event_status_prefix')} ${localizeStatus(p.status)}`,
      mediaUrl: p.image_url || makeHoloBanner(p.title, p.domain),
    });
  });

  state.events
    .filter((e) => e.highlight_in_event_mode !== false)
    .slice(0, 3)
    .forEach((e) => {
      slides.push({
        kicker: `${t(state.lang, 'event_act_kicker')} // ${localizeCategory(e.category)}`,
        title: e.title,
        body: e.description,
        meta: `${e.event_date} • ${e.location || t(state.lang, 'default_location')}`,
        mediaUrl: e.media_url || makeHoloBanner(e.title, e.category),
      });
    });

  state.eventMode.slides = slides;
}

function renderEventSlide() {
  const slides = state.eventMode.slides;
  if (!slides.length) return;
  const idx = ((state.eventMode.slideIndex % slides.length) + slides.length) % slides.length;
  state.eventMode.slideIndex = idx;
  const s = slides[idx];

  document.getElementById('event-slide-counter').textContent =
    `${t(state.lang, 'event_slide_label')} ${String(idx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  document.getElementById('event-mode-stage').innerHTML = `
    <div class="event-mode-slide">
      <span class="badge">${escapeHtml(s.kicker)}</span>
      <h2 class="gradient-text">${escapeHtml(s.title)}</h2>
      <p style="color:var(--text-muted);font-size:1.12rem;line-height:1.7">${escapeHtml(s.body)}</p>
      <div class="mono" style="margin-top:1.5rem;color:var(--electric-blue);font-size:0.88rem">
        ${escapeHtml(s.meta)}
      </div>
    </div>
    <div>
      <img class="event-mode-media" src="${escapeHtml(s.mediaUrl)}" alt="${escapeHtml(s.title)}" />
    </div>
  `;
}

function startEventAutoPlay() {
  stopEventAutoPlay();
  if (!state.eventMode.autoPlay) return;
  state.eventMode.timerId = setInterval(() => {
    state.eventMode.slideIndex += 1;
    renderEventSlide();
  }, 6000);
}

function stopEventAutoPlay() {
  if (state.eventMode.timerId) {
    clearInterval(state.eventMode.timerId);
    state.eventMode.timerId = null;
  }
}

function openEventMode() {
  buildEventSlides();
  state.eventMode.open = true;
  state.eventMode.slideIndex = 0;
  const overlay = document.getElementById('event-mode-overlay');
  if (!overlay) return;
  overlay.classList.add('open');
  renderEventSlide();
  startEventAutoPlay();
  audioEngine.playPortalChime();
  refreshIcons();
}

function closeEventMode() {
  state.eventMode.open = false;
  stopEventAutoPlay();
  document.getElementById('event-mode-overlay')?.classList.remove('open');
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function setupScrollObserver() {
  const sections = document.querySelectorAll('.lab-section');
  const observer = new IntersectionObserver(
    (entries) => {
      if (Date.now() < programmaticScrollUntil) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
          const idx = Number(entry.target.dataset.roomIndex);
          labScene?.goToRoom(idx);
          setActiveRoomUI(idx);
          if (idx === 1) {
            animateCounters();
          }
        }
      });
    },
    { threshold: [0.45] }
  );
  sections.forEach((sec) => observer.observe(sec));
}

function bindUIEvents() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audioEngine.playNavPulse();
      applyLanguage(btn.dataset.lang);
    });
  });

  document.querySelectorAll('[data-room], [data-room-target]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.dataset.room ?? el.dataset.roomTarget);
      navigateToRoom(idx);
    });
  });

  document.getElementById('enter-experience-btn')?.addEventListener('click', () => {
    audioEngine.enable();
    updateSoundButtonUI(true);
    navigateToRoom(1);
  });

  document.getElementById('quick-event-btn')?.addEventListener('click', openEventMode);
  document.getElementById('event-mode-btn')?.addEventListener('click', openEventMode);
  document.getElementById('event-exit-btn')?.addEventListener('click', closeEventMode);
  document.getElementById('event-native-fs-btn')?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  document.getElementById('event-prev-btn')?.addEventListener('click', () => {
    state.eventMode.slideIndex -= 1;
    renderEventSlide();
  });
  document.getElementById('event-next-btn')?.addEventListener('click', () => {
    state.eventMode.slideIndex += 1;
    renderEventSlide();
  });
  document.getElementById('event-autoplay-btn')?.addEventListener('click', (e) => {
    state.eventMode.autoPlay = !state.eventMode.autoPlay;
    e.target.textContent = state.eventMode.autoPlay ? t(state.lang, 'pause_cycle') : t(state.lang, 'resume_cycle');
    if (state.eventMode.autoPlay) startEventAutoPlay();
    else stopEventAutoPlay();
  });

  document.getElementById('sound-toggle-btn')?.addEventListener('click', () => {
    const on = audioEngine.toggle();
    updateSoundButtonUI(on);
  });

  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    document.getElementById('hud-nav')?.classList.toggle('mobile-open');
  });

  const modal = document.getElementById('project-modal');
  document.getElementById('project-modal-close')?.addEventListener('click', () => {
    modal.classList.remove('open');
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modal?.classList.remove('open');
      if (state.eventMode.open) closeEventMode();
    }
    if (state.eventMode.open && e.key === 'ArrowRight') {
      state.eventMode.slideIndex += 1;
      renderEventSlide();
    }
    if (state.eventMode.open && e.key === 'ArrowLeft') {
      state.eventMode.slideIndex -= 1;
      renderEventSlide();
    }
  });

  const joinForm = document.getElementById('join-form');
  const statusEl = document.getElementById('join-status-msg');
  joinForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(joinForm);
    const payload = {
      full_name: String(formData.get('full_name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      academic_level: String(formData.get('academic_level') || '').trim(),
      preferred_domain: String(formData.get('preferred_domain') || 'Electronics'),
      skills: String(formData.get('skills') || '').trim(),
      motivation: String(formData.get('motivation') || '').trim(),
    };

    statusEl.style.color = 'var(--electric-blue)';
    statusEl.textContent = t(state.lang, 'form_sending');

    try {
      await submitJoinRequest(payload);
      audioEngine.playPortalChime();
      joinForm.reset();
      statusEl.style.color = 'var(--success)';
      statusEl.textContent = t(state.lang, 'form_sent');
    } catch (err) {
      statusEl.style.color = 'var(--danger)';
      statusEl.textContent = `${t(state.lang, 'form_error')} ${err.message}`;
    }
  });
}

function updateSoundButtonUI(isOn) {
  const btn = document.getElementById('sound-toggle-btn');
  const label = document.getElementById('sound-label');
  if (!btn || !label) return;
  btn.classList.toggle('sound-on', isOn);
  label.textContent = isOn ? t(state.lang, 'sound_on') : t(state.lang, 'sound_off');
  const iconEl = btn.querySelector('svg, i');
  if (iconEl) {
    iconEl.setAttribute('data-lucide', isOn ? 'volume-2' : 'volume-x');
    refreshIcons();
  }
}

async function bootstrap() {
  const canvas = document.getElementById('lab-canvas');
  labScene = new LabScene(canvas);

  const [siteContent, members, projects, events] = await Promise.all([
    getSiteContent(),
    getMembers(),
    getProjects(),
    getEvents(),
  ]);

  state.siteContent = siteContent;
  state.members = members;
  state.projects = projects;
  state.events = events;

  const coreMembers = members.filter((m) => m.is_core_member);
  labScene.setCoreMembers(coreMembers);

  applyLanguage(state.lang);
  bindUIEvents();
  setupScrollObserver();
  refreshIcons();
}

bootstrap();
