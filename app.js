// ==================== SUPABASE CONFIG & INITIAL DATA ====================
const SUPABASE_URL = 'https://whpwbrfzugilfwnejddv.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndocHdicmZ6dWdpbGZ3bmVqZGR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MzA5MjEsImV4cCI6MjExMzAwNjkyMX0.w7BxLESRMztrtaJ60INR11ZxnIyTE6E3Pi61H0-MAQo';
const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const STORAGE_KEY_EVENTS = 'axs_mobile_events_v7';
const STORAGE_KEY_PROFILE = 'axs_mobile_profile_v4';
const STORAGE_KEY_TRANSFERS = 'axs_mobile_transfers_v3';

const DEFAULT_THEME = {
  bgApp: '#06102d',
  bgSurface: '#0b1942',
  blue: '#0066cc',
  purple: '#7c2ae8',
  showRecentlyViewed: true,
  faviconUrl: 'assets/favicon.png'
};

const DEFAULT_EVENTS = [
  {
    id: 'evt-u2',
    artist: 'U2: THE GREATEST SHOW ON EARTH WORLD TOUR',
    dateTime: 'Mon, Jul 05, 2027 • 7:30 PM',
    doors: '6:00 PM',
    venue: 'San Siro Stadium',
    city: 'Milano',
    address: 'Piazzale Angelo Moratti, 20151 Milano MI, Italy',
    gate: 'Gate 4 Entrance',
    thumb: 'assets/u2_banner.jpg',
    featured: true,
    seats: [
      { id: 'u2-1', sec: 'GA', row: 'GA1', seat: '1', tier: 'General Admission' },
      { id: 'u2-2', sec: 'GA', row: 'GA2', seat: '2', tier: 'General Admission' },
      { id: 'u2-3', sec: 'GA', row: 'GA3', seat: '3', tier: 'General Admission' },
      { id: 'u2-4', sec: 'GA', row: 'GA4', seat: '4', tier: 'General Admission' }
    ]
  },
  {
    id: 'evt-skz',
    artist: 'STRAY KIDS WORLD TOUR [RUN IT ARNHEM]',
    dateTime: 'Tue, Jul 27, 2027 • 7:30 PM',
    doors: '6:00 PM',
    venue: 'GelreDome',
    city: 'Arnhem',
    address: 'Batavierenweg 25, 6841 HN Arnhem, Netherlands',
    gate: 'Main Entrance North',
    thumb: 'assets/straykids_banner.jpg',
    featured: false,
    seats: [
      { id: 'skz-1', sec: 'SEC 102', row: 'F', seat: '14', tier: 'Reserved Seating' },
      { id: 'skz-2', sec: 'SEC 102', row: 'F', seat: '15', tier: 'Reserved Seating' }
    ]
  },
  {
    id: 'evt-bruno',
    artist: 'Bruno Mars: Live in Lisboa',
    dateTime: 'Sat, Jun 19, 2027 • 8:30 PM',
    doors: '6:30 PM',
    venue: 'Estádio da Luz',
    city: 'Lisboa, Portugal',
    address: 'Av. Eusébio da Silva Ferreira, 1500-313 Lisboa, Portugal',
    gate: 'Porta 12 Entrance',
    thumb: 'assets/bieber_featured.jpg',
    featured: false,
    seats: [
      { id: 'bm-1', sec: 'Sector 14', row: 'C', seat: '21', tier: 'VIP Floor' },
      { id: 'bm-2', sec: 'Sector 14', row: 'C', seat: '22', tier: 'VIP Floor' }
    ]
  },
  {
    id: 'evt-lakers',
    artist: 'LA Lakers vs. Golden State Warriors (NBA)',
    dateTime: 'Wed, Jan 20, 2027 • 7:30 PM',
    doors: '6:00 PM',
    venue: 'Crypto.com Arena',
    city: 'Los Angeles CA',
    address: '1111 S Figueroa St, Los Angeles, CA 90015',
    gate: 'Star Plaza Entrance',
    thumb: 'assets/lakers_banner.jpg',
    featured: false,
    seats: [
      { id: 'lak-1', sec: '111', row: '4', seat: '13', tier: 'Lower Bowl' },
      { id: 'lak-2', sec: '111', row: '4', seat: '14', tier: 'Lower Bowl' }
    ]
  },
  {
    id: 'evt-kings',
    artist: 'LA Kings vs. Edmonton Oilers (NHL)',
    dateTime: 'Sat, Feb 06, 2027 • 7:00 PM',
    doors: '5:30 PM',
    venue: 'Crypto.com Arena',
    city: 'Los Angeles CA',
    address: '1111 S Figueroa St, Los Angeles, CA 90015',
    gate: 'Gate B',
    thumb: 'assets/kings_banner.jpg',
    featured: false,
    seats: [
      { id: 'kng-1', sec: '105', row: '8', seat: '5', tier: 'Club Level' },
      { id: 'kng-2', sec: '105', row: '8', seat: '6', tier: 'Club Level' }
    ]
  },
  {
    id: 'evt-dodgers',
    artist: 'LA Dodgers vs. New York Yankees (MLB)',
    dateTime: 'Fri, May 14, 2027 • 7:10 PM',
    doors: '5:10 PM',
    venue: 'Dodger Stadium',
    city: 'Los Angeles CA',
    address: '1000 Vin Scully Ave, Los Angeles, CA 90012',
    gate: 'Centerfield Gate',
    thumb: 'assets/dodgers_banner.jpg',
    featured: false,
    seats: [
      { id: 'dod-1', sec: 'Field 24', row: 'G', seat: '7', tier: 'Field Box' },
      { id: 'dod-2', sec: 'Field 24', row: 'G', seat: '8', tier: 'Field Box' }
    ]
  }
];

let currentUser = null;
let loadedSupabaseUserId = null;
let authMode = 'login';
let eventsData = loadLocalEvents();
let userProfile = loadLocalProfile();
let transferHistory = loadLocalTransfers();

let searchQuery = '';
let discoverGenre = 'all';
let activeEventsHubTab = 'upcoming';
let hubHeroIndex = 0;
let activeTicketEventId = eventsData[1]?.id || eventsData[0]?.id;
let activeSeatIndex = 0;
let qrSecondsLeft = 60;
let qrInterval = null;

let transferState = {
  step: 1,
  eventId: eventsData[1]?.id || eventsData[0]?.id,
  selectedSeatIds: [],
  recipient: { firstName: '', lastName: '', email: '', message: '' },
  generatedCode: null,
  codeTimer: null,
  lastReceipt: null
};

// ==================== LOCAL FALLBACK STORAGE (PER-ACCOUNT SAFE + LEGACY RECOVERY) ====================
const LEGACY_EVENT_KEYS = [
  'axs_mobile_events_v6',
  'axs_mobile_events_v5',
  'axs_mobile_events_v4',
  'axs_mobile_events_v3',
  'axs_mobile_events_v2'
];

function getEventsStorageKey(userId = currentUser?.id) {
  return userId ? `${STORAGE_KEY_EVENTS}_${userId}` : STORAGE_KEY_EVENTS;
}

function collectLegacyCustomEvents() {
  const defaultIds = new Set(DEFAULT_EVENTS.map((d) => d.id));
  const recovered = [];
  const seenIds = new Set();

  for (const key of LEGACY_EVENT_KEYS) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) continue;
      for (const ev of arr) {
        if (!ev || !ev.id || seenIds.has(ev.id)) continue;
        // Keep user-created events (timestamp IDs or non-default IDs)
        if (/^evt-\d{10,}/.test(ev.id) || !defaultIds.has(ev.id)) {
          seenIds.add(ev.id);
          recovered.push(ev);
        }
      }
    } catch (_) {}
  }
  return recovered;
}

function loadLocalEvents(userId = null) {
  try {
    const raw = localStorage.getItem(getEventsStorageKey(userId));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const legacy = collectLegacyCustomEvents();
        if (legacy.length > 0) {
          const existingIds = new Set(parsed.map((e) => e.id));
          const missing = legacy.filter((l) => !existingIds.has(l.id));
          if (missing.length > 0) {
            const merged = [...missing, ...parsed];
            localStorage.setItem(getEventsStorageKey(userId), JSON.stringify(merged));
            return merged;
          }
        }
        return parsed;
      }
    }
  } catch (_) {}

  const defaults = JSON.parse(JSON.stringify(DEFAULT_EVENTS));
  const legacy = collectLegacyCustomEvents();
  return legacy.length > 0 ? [...legacy, ...defaults] : defaults;
}

function saveLocalEvents(userId = currentUser?.id) {
  try {
    localStorage.setItem(getEventsStorageKey(userId), JSON.stringify(eventsData));
    return true;
  } catch (err) {
    console.error('Local storage save error:', err);
    showToast('Storage full—try a smaller image.');
    return false;
  }
}

function loadLocalProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return {
    displayName: 'Alexandria',
    greetingText: 'Good Afternoon',
    avatarInitials: 'AW',
    city: 'Los Angeles',
    phone: '+44 XXXXX XXX616',
    theme: { ...DEFAULT_THEME }
  };
}

function saveLocalProfile() {
  localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(userProfile));
}

function loadLocalTransfers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TRANSFERS);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return [];
}

function saveLocalTransfers() {
  localStorage.setItem(STORAGE_KEY_TRANSFERS, JSON.stringify(transferHistory));
}

// ==================== INITIALIZATION & SUPABASE SESSION ====================
document.addEventListener('DOMContentLoaded', async () => {
  applyProfileToUI();
  renderAllViews();
  startQrCountdown();

  if (sb) {
    const { data } = await sb.auth.getSession();
    if (data?.session?.user) {
      await handleUserSignedIn(data.session.user);
    }
    sb.auth.onAuthStateChange(async (event, session) => {
      if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') && session?.user) {
        if (loadedSupabaseUserId !== session.user.id) {
          await handleUserSignedIn(session.user);
        }
      } else if (event === 'SIGNED_OUT') {
        currentUser = null;
        loadedSupabaseUserId = null;
        eventsData = loadLocalEvents(null);
        userProfile = loadLocalProfile();
        transferHistory = loadLocalTransfers();
        updateAuthUI();
        applyProfileToUI();
        renderAllViews();
      }
    });
  }
});

function renderAllViews() {
  renderDiscover();
  renderEventsHub();
  renderActiveTicketView();
  initTransferFlow();
  renderSettingsEventsList();
}

// ==================== SUPABASE AUTH & DATA SYNC ====================
async function handleUserSignedIn(user) {
  currentUser = user;
  loadedSupabaseUserId = user.id;
  updateAuthUI();
  await loadUserDataFromSupabase(user);
}

function updateAuthUI() {
  const badge = document.getElementById('authStatusBadge');
  const emailEl = document.getElementById('authUserEmail');
  const openBtn = document.getElementById('openAuthBtn');
  const outBtn = document.getElementById('signOutBtn');

  if (currentUser) {
    badge.textContent = 'Synced Account';
    emailEl.textContent = `Signed in as ${currentUser.email}`;
    openBtn.textContent = 'Switch Account';
    outBtn.classList.remove('hidden');
  } else {
    badge.textContent = 'Guest Mode';
    emailEl.textContent = 'Sign in or create an account to sync your personalized interface and tickets.';
    openBtn.textContent = 'Sign In / Sign Up';
    outBtn.classList.add('hidden');
  }
}

async function loadUserDataFromSupabase(user) {
  if (!sb || !user) return;

  // 1. Profile + Theme
  const { data: prof } = await sb
    .from('axs_profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (prof) {
    userProfile = {
      displayName: prof.display_name || 'Alexandria',
      greetingText: prof.greeting_text || 'Good Afternoon',
      avatarInitials: prof.avatar_initials || 'AW',
      city: prof.city || 'Los Angeles',
      phone: prof.phone || '+44 XXXXX XXX616',
      theme: { ...DEFAULT_THEME, ...(prof.theme || {}) }
    };
  } else {
    const metaName = user.user_metadata?.display_name || user.email.split('@')[0] || 'Alexandria';
    const initials = metaName.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'AX';
    userProfile = {
      displayName: metaName,
      greetingText: 'Good Afternoon',
      avatarInitials: initials,
      city: 'Los Angeles',
      phone: '+44 XXXXX XXX616',
      theme: { ...DEFAULT_THEME }
    };
    await sb.from('axs_profiles').upsert({
      id: user.id,
      email: user.email,
      display_name: userProfile.displayName,
      greeting_text: userProfile.greetingText,
      avatar_initials: userProfile.avatarInitials,
      city: userProfile.city,
      phone: userProfile.phone,
      theme: userProfile.theme
    });
  }

  // 2. Events
  const { data: evts, error: evtsErr } = await sb
    .from('axs_events')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true });

  if (evtsErr) {
    console.error('Supabase load events error:', evtsErr);
    eventsData = loadLocalEvents(user.id);
  } else if (evts && evts.length > 0) {
    const dbEvents = evts.map((r) => ({
      id: r.id,
      artist: r.artist,
      dateTime: r.date_time,
      doors: r.doors || '7:00 PM',
      venue: r.venue,
      city: r.city,
      address: r.address || `${r.venue}, ${r.city}`,
      gate: r.gate || 'Gate B',
      thumb: r.thumb || 'assets/concert_1.jpg',
      genre: r.genre || 'music',
      featured: Boolean(r.featured),
      seats: Array.isArray(r.seats) ? r.seats : []
    }));
    // Merge any locally-created custom events that haven't synced to Supabase yet
    const localCustom = loadLocalEvents(user.id).filter((e) => /^evt-\d{10,}/.test(e.id));
    const dbIds = new Set(dbEvents.map((e) => e.id));
    const unsynced = localCustom.filter((e) => !dbIds.has(e.id));
    if (unsynced.length > 0) {
      await sb.from('axs_events').upsert(
        unsynced.map((ev) => ({
          id: ev.id,
          user_id: user.id,
          artist: ev.artist,
          date_time: ev.dateTime,
          doors: ev.doors,
          venue: ev.venue,
          city: ev.city,
          address: ev.address,
          gate: ev.gate,
          thumb: ev.thumb,
          genre: ev.genre || 'music',
          featured: Boolean(ev.featured),
          seats: ev.seats
        }))
      );
      eventsData = [...unsynced, ...dbEvents];
    } else {
      eventsData = dbEvents;
    }
    saveLocalEvents(user.id);
  } else {
    // Seed default events only when this account truly has 0 rows in Supabase
    const cached = loadLocalEvents(user.id);
    const hasCustomLocal = localStorage.getItem(getEventsStorageKey(user.id));
    eventsData = hasCustomLocal
      ? cached
      : DEFAULT_EVENTS.map((d) => ({
          ...JSON.parse(JSON.stringify(d)),
          id: `${d.id}-${user.id.slice(0, 6)}`
        }));
    const rows = eventsData.map((ev) => ({
      id: ev.id,
      user_id: user.id,
      artist: ev.artist,
      date_time: ev.dateTime,
      doors: ev.doors,
      venue: ev.venue,
      city: ev.city,
      address: ev.address,
      gate: ev.gate,
      thumb: ev.thumb,
      genre: ev.genre || 'music',
      featured: Boolean(ev.featured),
      seats: ev.seats
    }));
    await sb.from('axs_events').upsert(rows);
    saveLocalEvents(user.id);
  }

  // 3. Transfers
  const { data: trfs } = await sb
    .from('axs_transfers')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  transferHistory = (trfs || []).map((t) => ({
    id: t.id,
    event: t.event_name,
    recipient: t.recipient,
    seats: t.seats
  }));

  activeTicketEventId = eventsData[1]?.id || eventsData[0]?.id;
  transferState.eventId = activeTicketEventId;
  applyProfileToUI();
  renderAllViews();
}

function openAuthModal() {
  document.getElementById('authErrorText').classList.add('hidden');
  document.getElementById('authModal').classList.remove('hidden');
}

function closeAuthModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('authModal').classList.add('hidden');
}

function switchAuthTab(mode) {
  authMode = mode;
  const isSignup = mode === 'signup';
  document.getElementById('authTabLogin').classList.toggle('active', !isSignup);
  document.getElementById('authTabSignup').classList.toggle('active', isSignup);
  document.getElementById('authNameWrap').classList.toggle('hidden', !isSignup);
  document.getElementById('authModalTitle').textContent = isSignup ? 'Create AXS Account' : 'Sign In to AXS';
  document.getElementById('authSubmitBtn').textContent = isSignup ? 'Create Account' : 'Sign In';
  document.getElementById('authErrorText').classList.add('hidden');
}

async function handleAuthSubmit(e) {
  e.preventDefault();
  if (!sb) {
    showToast('Supabase client not loaded');
    return;
  }
  const email = document.getElementById('authEmail').value.trim();
  const password = document.getElementById('authPassword').value;
  const displayName = document.getElementById('authDisplayName').value.trim();
  const errEl = document.getElementById('authErrorText');
  errEl.classList.add('hidden');

  try {
    if (authMode === 'signup') {
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName || email.split('@')[0] } }
      });
      if (error) throw error;
      if (data.user) {
        await handleUserSignedIn(data.user);
        closeAuthModal();
        showToast('Account created & personalized!');
      }
    } else {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (data.user) {
        await handleUserSignedIn(data.user);
        closeAuthModal();
        showToast('Signed in!');
      }
    }
  } catch (err) {
    errEl.textContent = err.message || 'Authentication failed';
    errEl.classList.remove('hidden');
  }
}

async function signOutAccount() {
  if (sb) await sb.auth.signOut();
  showToast('Signed out');
}

// ==================== PERSONALIZATION & PROFILE UI ====================
function applyProfileToUI() {
  const name = userProfile.displayName || 'Alexandria';
  const greeting = userProfile.greetingText || 'Good Afternoon';
  const city = userProfile.city || 'Los Angeles';
  const initials =
    userProfile.avatarInitials ||
    name.split(/\s+/).map((p) => p[0]).join('').slice(0, 2).toUpperCase() ||
    'AW';
  const theme = { ...DEFAULT_THEME, ...(userProfile.theme || {}) };

  // Apply CSS variables to personalize the entire interface
  const root = document.documentElement.style;
  root.setProperty('--bg-app', theme.bgApp);
  root.setProperty('--bg-surface', theme.bgSurface);
  root.setProperty('--blue', theme.blue);
  root.setProperty('--purple', theme.purple);

  const recentSec = document.getElementById('recentlyViewedSection');
  if (recentSec) recentSec.classList.toggle('hidden', theme.showRecentlyViewed === false);

  document.getElementById('greetingTitle').textContent = `${greeting}, ${name}!`;
  const cityLabel = document.getElementById('userCityLabel');
  if (cityLabel) cityLabel.textContent = city;
  document.getElementById('avatarBadge').textContent = initials;

  // Sync settings form inputs
  document.getElementById('settingGreeting').value = greeting;
  document.getElementById('settingDisplayName').value = name;
  document.getElementById('settingInitials').value = initials;
  document.getElementById('settingCity').value = city;
  document.getElementById('settingPhone').value = userProfile.phone || '+44 XXXXX XXX616';
  document.getElementById('settingShowRecent').checked = theme.showRecentlyViewed !== false;
  const favInput = document.getElementById('settingFaviconUrl');
  if (favInput) favInput.value = theme.faviconUrl || 'assets/favicon.png';
  applyFavicon(theme.faviconUrl || 'assets/favicon.png');

  const masked = (userProfile.phone || '+44 XXXXX XXX616').replace(/^\+\d+\s*/, '');
  document.getElementById('verifyMaskedPhone').textContent = masked;
  document.getElementById('verifyPhoneInput').value = masked;
}

function replaceHeadLink(id, rel, href, extraAttrs = {}) {
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const link = document.createElement('link');
  link.id = id;
  link.rel = rel;
  link.href = href;
  Object.entries(extraAttrs).forEach(([k, v]) => link.setAttribute(k, v));
  document.head.appendChild(link);
}

function applyFavicon(url) {
  const href = (url || '').trim() || 'assets/favicon.png';
  replaceHeadLink('siteFavicon', 'icon', href);
  replaceHeadLink('siteShortcutIcon', 'shortcut icon', href);
  replaceHeadLink('appleTouchIcon', 'apple-touch-icon', href, { sizes: '180x180' });
  replaceHeadLink('appleTouchIconPrecomposed', 'apple-touch-icon-precomposed', href, { sizes: '180x180' });
  const preview = document.getElementById('faviconPreviewImg');
  if (preview) preview.src = href;
}

function handleFaviconUpload(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    document.getElementById('settingFaviconUrl').value = dataUrl;
    applyFavicon(dataUrl);
    showToast('Favicon loaded! Tap Save & Apply Personalization.');
  };
  reader.readAsDataURL(file);
}

async function saveProfileSettings() {
  const displayName = document.getElementById('settingDisplayName').value.trim() || 'Alexandria';
  const greetingText = document.getElementById('settingGreeting').value.trim() || 'Good Afternoon';
  const avatarInitials = document.getElementById('settingInitials').value.trim().toUpperCase() || 'AW';
  const city = document.getElementById('settingCity').value.trim() || 'Los Angeles';
  const phone = document.getElementById('settingPhone').value.trim() || '+44 XXXXX XXX616';

  const theme = {
    ...DEFAULT_THEME,
    showRecentlyViewed: document.getElementById('settingShowRecent').checked,
    faviconUrl: document.getElementById('settingFaviconUrl')?.value.trim() || 'assets/favicon.png'
  };

  userProfile = { displayName, greetingText, avatarInitials, city, phone, theme };
  saveLocalProfile();
  applyProfileToUI();

  if (sb && currentUser) {
    await sb.from('axs_profiles').upsert({
      id: currentUser.id,
      email: currentUser.email,
      display_name: displayName,
      greeting_text: greetingText,
      avatar_initials: avatarInitials,
      city,
      phone,
      theme,
      updated_at: new Date().toISOString()
    });
  }

  showToast('Interface & profile saved!');
}

function resetDefaultTheme() {
  document.getElementById('themeBgApp').value = DEFAULT_THEME.bgApp;
  document.getElementById('themeBgSurface').value = DEFAULT_THEME.bgSurface;
  document.getElementById('themeBlue').value = DEFAULT_THEME.blue;
  document.getElementById('themePurple').value = DEFAULT_THEME.purple;
  document.getElementById('settingShowRecent').checked = true;
  saveProfileSettings();
}

// ==================== NAVIGATION ====================
function navigateTo(viewName) {
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.b-tab').forEach((btn) => {
    const isTicketTab = btn.dataset.view === 'events' && (viewName === 'events' || viewName === 'tickets');
    btn.classList.toggle('active', btn.dataset.view === viewName || isTicketTab);
  });

  const bottomBar = document.querySelector('.bottom-tab-bar');
  if (bottomBar) {
    const showBottomBar =
      viewName === 'discover' || viewName === 'events' || viewName === 'tickets' || viewName === 'sell';
    bottomBar.classList.toggle('hidden', !showBottomBar);
  }

  if (viewName === 'events') renderEventsHub();
  if (viewName === 'tickets') renderActiveTicketView();
  if (viewName === 'transfer') renderTransferUI();
  if (viewName === 'settings') renderSettingsEventsList();

  const viewport = document.querySelector('.screen-viewport');
  if (viewport) viewport.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== DISCOVER ====================
function setDiscoverGenre(genre) {
  discoverGenre = genre;
  const badge = document.getElementById('discoverGenreBadge');
  if (badge) {
    badge.textContent = genre === 'music' ? 'Music' : genre === 'sports' ? 'Sports' : 'All';
  }
  renderDiscover();
}

function renderDiscover() {
  const carousel = document.getElementById('featuredCarousel');
  if (carousel && eventsData.length > 0) {
    const ordered = [
      ...eventsData.filter((e) => e.featured),
      ...eventsData.filter((e) => !e.featured)
    ];
    carousel.innerHTML = ordered
      .map(
        (evt, idx) => `
        <article class="${idx === 0 ? 'featured-hero-card' : 'featured-peek-card'}" onclick="openEventDetails('${evt.id}')">
          <div class="featured-img-wrap">
            <img src="${escapeHtml(evt.thumb || 'assets/u2_banner.jpg')}" alt="${escapeHtml(evt.artist)}" class="featured-img" />
            <div class="featured-img-overlay"></div>
            <div class="featured-card-body">
              <p class="featured-date">${escapeHtml(evt.dateTime)}</p>
              <h2 class="featured-artist">${escapeHtml(evt.artist)}</h2>
              <p class="featured-venue">${escapeHtml(evt.venue)}, ${escapeHtml(evt.city)}</p>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  const q = searchQuery.trim().toLowerCase();
  const filtered = eventsData.filter((evt) => {
    const isSports = evt.genre === 'sports' || /\b(NBA|NHL|MLB|Lakers|Kings|Dodgers)\b/i.test(evt.artist);
    const matchGenre =
      discoverGenre === 'all' ||
      (discoverGenre === 'sports' && isSports) ||
      (discoverGenre === 'music' && !isSports);
    const matchSearch =
      !q ||
      evt.artist.toLowerCase().includes(q) ||
      evt.venue.toLowerCase().includes(q) ||
      evt.city.toLowerCase().includes(q);
    return matchGenre && matchSearch;
  });

  const grid = document.getElementById('eventsGrid');
  if (filtered.length === 0) {
    grid.innerHTML = `<div style="color:var(--text-muted);font-size:13px;">No matching events found.</div>`;
  } else {
    grid.innerHTML = filtered
      .map(
        (evt) => `
        <article class="recent-card" onclick="openEventDetails('${evt.id}')" title="${escapeHtml(evt.artist)}">
          <div class="recent-thumb-wrap">
            <div class="recent-hot-badge">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 2.2c.4 2.7 2.8 4.4 4.1 6.7 1 1.8 1.2 4.1.3 6.2-1.1 2.7-3.6 4.4-6.4 4.4-3.7 0-6.5-2.7-6.5-6.4 0-2.6 1.2-4.8 3.2-6.4.2 1.5 1 2.5 2.1 3-.2-2.8 1-5.4 3.2-7.5zm-1.6 14.3c1.6 0 2.7-1.1 2.7-2.6 0-1.1-.6-2-1.5-2.9-.1 1-.6 1.7-1.3 2-.5-.8-.6-1.6-.3-2.5-1.1.8-1.7 1.9-1.7 3.2 0 1.6 1 2.8 2.1 2.8z" />
              </svg>
            </div>
            <img src="${escapeHtml(evt.thumb || 'assets/concert_1.jpg')}" alt="${escapeHtml(evt.artist)}" class="recent-thumb-img" />
          </div>
        </article>
      `
      )
      .join('');
  }

  const listEl = document.getElementById('discoverShowsList');
  if (listEl) {
    listEl.innerHTML = filtered
      .map(
        (evt) => `
        <article class="discover-show-row" onclick="openEventDetails('${evt.id}')">
          <img src="${escapeHtml(evt.thumb || 'assets/u2_banner.jpg')}" alt="${escapeHtml(evt.artist)}" class="discover-show-thumb" />
          <div class="discover-show-info">
            <div class="discover-show-date">${escapeHtml(evt.dateTime)}</div>
            <div class="discover-show-title">${escapeHtml(evt.artist)}</div>
            <div class="discover-show-venue">${escapeHtml(evt.venue)} &bull; ${escapeHtml(evt.city)}</div>
          </div>
        </article>
      `
      )
      .join('');
  }
}

function openFeaturedEvent() {
  const id = document.getElementById('featuredCard').dataset.id;
  if (id) openEventDetails(id);
}

function openNextFeatured() {
  const next = eventsData[1] || eventsData[0];
  if (next) openEventDetails(next.id);
}

function openEventDetails(eventId) {
  activeTicketEventId = eventId;
  activeSeatIndex = 0;
  navigateTo('tickets');
}

function filterEvents(val) {
  searchQuery = val;
  document.getElementById('clearSearchBtn').classList.toggle('hidden', !val);
  renderDiscover();
}

function clearSearch() {
  document.getElementById('eventSearchInput').value = '';
  filterEvents('');
}

// ==================== YOUR EVENTS HUB ====================
function switchEventsHubTab(tab, btn) {
  activeEventsHubTab = tab;
  document.querySelectorAll('#view-events .u-tab').forEach((t) => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderEventsHub();
}

function renderEventsHub() {
  const heroEl = document.getElementById('hubHeroCard');
  const listEl = document.getElementById('eventsHubList');
  if (!listEl || !heroEl) return;

  if (activeEventsHubTab === 'transferred') {
    heroEl.innerHTML = '';
    heroEl.classList.add('hidden');
    if (transferHistory.length === 0) {
      listEl.innerHTML = `<div class="navy-options-list"><p style="color:var(--text-muted);font-size:13px;">No transferred tickets yet.</p></div>`;
      return;
    }
    listEl.innerHTML = transferHistory
      .map(
        (t) => {
          const matchedEvt = eventsData.find((e) => e.artist === t.event);
          const thumbSrc = t.thumb || matchedEvt?.thumb || 'assets/u2_banner.jpg';
          return `
        <div class="hub-event-card">
          <img src="${escapeHtml(thumbSrc)}" alt="" class="hub-event-thumb" />
          <div class="hub-event-info">
            <span class="hub-new-badge">TRANSFERRED</span>
            <div class="hub-event-title">${escapeHtml(t.event)}</div>
            <div class="hub-event-tickets">To: ${escapeHtml(t.recipient)}</div>
            <div class="hub-event-tickets">${escapeHtml(t.seats)}</div>
          </div>
        </div>
      `;
        }
      )
      .join('');
    return;
  }

  if (activeEventsHubTab === 'past') {
    heroEl.innerHTML = '';
    heroEl.classList.add('hidden');
    listEl.innerHTML = `<div class="navy-options-list"><p style="color:var(--text-muted);font-size:13px;">No past events in your history.</p></div>`;
    return;
  }

  heroEl.classList.remove('hidden');
  const featuredFirst = [
    ...eventsData.filter((e) => e.featured),
    ...eventsData.filter((e) => !e.featured)
  ];
  const heroCandidates = featuredFirst.slice(0, Math.min(2, featuredFirst.length));
  if (hubHeroIndex >= heroCandidates.length) hubHeroIndex = 0;
  const heroEvt = heroCandidates[hubHeroIndex];

  if (heroEvt) {
    heroEl.innerHTML = `
      <div class="hub-hero-media">
        <img src="${escapeHtml(heroEvt.thumb || 'assets/u2_banner.jpg')}" alt="${escapeHtml(heroEvt.artist)}" class="hub-hero-img" />
        <div class="hub-hero-fade"></div>
      </div>
      <div class="hub-hero-content">
        <div class="hub-hero-title">${escapeHtml(heroEvt.artist)}</div>
        <div class="hub-hero-meta">${escapeHtml(heroEvt.dateTime)} | ${escapeHtml(heroEvt.venue)}, ${escapeHtml(heroEvt.city)}</div>
        <button class="hub-view-ticket-btn" onclick="openEventDetails('${heroEvt.id}')">View Ticket</button>
        <div class="hub-dots">
          ${heroCandidates
            .map(
              (_, i) =>
                `<button class="hub-dot ${i === hubHeroIndex ? 'active' : ''}" onclick="setHubHeroIndex(${i})" aria-label="Slide ${i + 1}"></button>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  const listEvents = eventsData.filter((e) => !heroEvt || e.id !== heroEvt.id);
  listEl.innerHTML = listEvents
    .map(
      (evt) => `
      <article class="hub-event-card" onclick="openEventDetails('${evt.id}')">
        <img src="${escapeHtml(evt.thumb || 'assets/u2_banner.jpg')}" alt="${escapeHtml(evt.artist)}" class="hub-event-thumb" />
        <div class="hub-event-info">
          <div class="hub-event-date">${escapeHtml(evt.dateTime)} | ${escapeHtml(evt.venue)}</div>
          <div class="hub-event-title">${escapeHtml(evt.artist)}</div>
          <div class="hub-event-tickets">${evt.seats.length} Ticket${evt.seats.length === 1 ? '' : 's'}</div>
        </div>
      </article>
    `
    )
    .join('');
}

function setHubHeroIndex(idx) {
  hubHeroIndex = idx;
  renderEventsHub();
}

// ==================== MY TICKETS / MOBILE ID ====================
function renderActiveTicketView() {
  const evt = eventsData.find((e) => e.id === activeTicketEventId) || eventsData[0];
  if (!evt) return;

  activeTicketEventId = evt.id;
  const seats = evt.seats.length
    ? evt.seats
    : [{ id: 's0', sec: 'GA', row: '', seat: '', tier: 'Standard Admission' }];

  document.getElementById('activeTicketArtist').textContent = evt.artist;
  document.getElementById('activeTicketMeta').textContent = `${evt.dateTime} | ${evt.venue}`;
  document.getElementById('tabBtnTickets').textContent = `Tickets (${seats.length})`;

  document.getElementById('infoDoorsTime').textContent = `Doors Open @ ${evt.doors || '7:00 PM'}`;
  document.getElementById('infoVenueName').textContent = evt.venue;
  document.getElementById('mapPinLabel').textContent = evt.venue;
  document.getElementById('infoVenueAddress').textContent = evt.address || `${evt.venue}, ${evt.city}`;

  const stackEl = document.getElementById('ticketCardsStack');
  if (stackEl) {
    const gateText = evt.gate || 'MAIN ENTRANCE';
    stackEl.innerHTML = seats
      .map((s) => {
        const isGA = String(s.sec).toUpperCase() === 'GA' || (!s.row && !s.seat);
        const tierLabel = s.tier || 'Standard Admission';
        const seatBody = isGA
          ? `
            <div class="stacked-sec-only">
              <span class="stacked-sec-lbl">SECTION</span>
              <span class="stacked-sec-val">${escapeHtml(s.sec)}</span>
            </div>
          `
          : `
            <div class="ticket-seat-grid" style="padding-bottom:0;">
              <div class="t-seat-col">
                <span class="t-seat-lbl">SEC</span>
                <span class="t-seat-val">${escapeHtml(s.sec)}</span>
              </div>
              <div class="t-seat-col">
                <span class="t-seat-lbl">ROW</span>
                <span class="t-seat-val">${escapeHtml(s.row || '-')}</span>
              </div>
              <div class="t-seat-col">
                <span class="t-seat-lbl">SEAT</span>
                <span class="t-seat-val">${escapeHtml(s.seat || '-')}</span>
              </div>
            </div>
          `;
        return `
          <div class="stacked-ticket-card">
            <div class="stacked-gate-bar">Entry: ${escapeHtml(gateText)}</div>
            <div class="stacked-ticket-body">
              <div class="stacked-tier">${escapeHtml(tierLabel)}</div>
              ${seatBody}
            </div>
          </div>
        `;
      })
      .join('');
  }

  drawQrCode(`${evt.id}-${seats[0].sec}-${seats[0].row}-${seats[0].seat}-${Math.floor(Date.now() / 60000)}`);
}

function selectTicketPass(idx) {
  activeSeatIndex = idx;
  renderActiveTicketView();
}

function switchTicketTab(tab) {
  const isTickets = tab === 'tickets';
  document.getElementById('tabBtnTickets').classList.toggle('active', isTickets);
  document.getElementById('tabBtnInfo').classList.toggle('active', !isTickets);
  document.getElementById('ticketPanelScan').classList.toggle('active', isTickets);
  document.getElementById('ticketPanelInfo').classList.toggle('active', !isTickets);
}

function toggleEventDesc() {
  document.getElementById('eventDescText').textContent =
    'Experience live concert production with full lighting, stage acoustics, and special guests. AXS Mobile ID entry is required at all gates—screenshots will not scan.';
}

function startQrCountdown() {
  if (qrInterval) clearInterval(qrInterval);
  qrInterval = setInterval(() => {
    qrSecondsLeft -= 1;
    if (qrSecondsLeft <= 0) refreshQrCode(false);
    const label = document.getElementById('qrCountdown');
    if (label) label.textContent = qrSecondsLeft;
  }, 1000);
}

function refreshQrCode(manual) {
  qrSecondsLeft = 60;
  drawQrCode(`${activeTicketEventId}-${Date.now()}`);
  if (manual) showToast('Mobile ID refreshed');
}

function drawQrCode(seedStr) {
  const canvas = document.getElementById('qrCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const modules = 25;
  const cell = size / modules;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= modules - 7) || (r >= modules - 7 && c < 7);

  ctx.fillStyle = '#06102d';
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (isFinder(r, c)) continue;
      hash ^= (r * 31 + c * 17);
      hash = Math.imul(hash, 16777619);
      if ((hash >>> 0) % 10 < 5) {
        ctx.fillRect(c * cell, r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }

  const drawFinder = (sr, sc) => {
    ctx.fillStyle = '#06102d';
    ctx.fillRect(sc * cell, sr * cell, 7 * cell, 7 * cell);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect((sc + 1) * cell, (sr + 1) * cell, 5 * cell, 5 * cell);
    ctx.fillStyle = '#06102d';
    ctx.fillRect((sc + 2) * cell, (sr + 2) * cell, 3 * cell, 3 * cell);
  };
  drawFinder(0, 0);
  drawFinder(0, modules - 7);
  drawFinder(modules - 7, 0);
}

function startTransferFromTicket() {
  transferState.eventId = activeTicketEventId;
  transferState.step = 1;
  const evt = eventsData.find((e) => e.id === transferState.eventId);
  transferState.selectedSeatIds = evt && evt.seats[0] ? [evt.seats[0].id] : [];
  navigateTo('transfer');
}

function startSellFromTicket() {
  const evt = eventsData.find((e) => e.id === activeTicketEventId);
  if (evt) {
    const sellThumb = document.getElementById('sellBannerThumb');
    if (sellThumb) sellThumb.src = evt.thumb || 'assets/u2_banner.jpg';
    document.getElementById('sellBannerArtist').textContent = evt.artist;
    document.getElementById('sellBannerMeta').textContent = `${evt.dateTime} | ${evt.venue}`;
  }
  navigateTo('sell');
}

function confirmListing() {
  showToast('Listing posted!');
  navigateTo('discover');
}

function focusListingNotes() {
  document.getElementById('listingNotesInput').focus();
}

// ==================== TRANSFER FLOW ====================
function initTransferFlow() {
  const evt = eventsData.find((e) => e.id === transferState.eventId) || eventsData[0];
  if (evt) {
    transferState.eventId = evt.id;
    transferState.selectedSeatIds = evt.seats[0] ? [evt.seats[0].id] : [];
  }
  renderTransferUI();
}

function changeTransferEvent(eventId) {
  transferState.eventId = eventId;
  const evt = eventsData.find((e) => e.id === eventId);
  transferState.selectedSeatIds = evt && evt.seats[0] ? [evt.seats[0].id] : [];
  renderTransferUI();
}

function renderTransferUI() {
  const selectEl = document.getElementById('transferEventSelect');
  selectEl.innerHTML = eventsData
    .map((e) => `<option value="${e.id}" ${e.id === transferState.eventId ? 'selected' : ''}>${escapeHtml(e.artist)}</option>`)
    .join('');

  const evt = eventsData.find((e) => e.id === transferState.eventId) || eventsData[0];
  if (!evt) return;

  const eventThumb = evt.thumb || 'assets/u2_banner.jpg';
  const t1 = document.getElementById('step1EventThumb');
  const t2 = document.getElementById('step2EventThumb');
  const t3 = document.getElementById('step3EventThumb');
  if (t1) t1.src = eventThumb;
  if (t2) t2.src = eventThumb;
  if (t3) t3.src = eventThumb;

  document.getElementById('step1EventTitle').textContent = evt.artist;
  document.getElementById('step1EventDate').textContent = evt.dateTime;
  document.getElementById('step2EventDate').textContent = evt.dateTime;
  document.getElementById('step2EventArtist').textContent = evt.artist;
  document.getElementById('step3EventDate').textContent = evt.dateTime;
  document.getElementById('step3EventArtist').textContent = evt.artist;

  const count = transferState.selectedSeatIds.length;
  document.getElementById('transferSelectedCount').textContent = count;
  document.getElementById('transferSelectedCountReview').textContent = count;

  const s = transferState.step;
  document.getElementById('transferBackIcon').innerHTML = s === 1 || s === 5 ? '&times;' : '&lsaquo;';

  const stepper = document.getElementById('transferStepperBar');
  if (s === 1) {
    stepper.innerHTML = `
      <span class="c-pill">1. Select</span>
      <span class="c-line"></span>
      <span class="c-step">2</span>
      <span class="c-line"></span>
      <span class="c-step">3</span>
    `;
  } else if (s === 2) {
    stepper.innerHTML = `
      <span class="c-step done">1</span>
      <span class="c-line done"></span>
      <span class="c-pill">2. Recipient</span>
      <span class="c-line"></span>
      <span class="c-step">3</span>
    `;
  } else if (s === 3) {
    stepper.innerHTML = `
      <span class="c-step done">1</span>
      <span class="c-line done"></span>
      <span class="c-step done">2</span>
      <span class="c-line done"></span>
      <span class="c-pill">3. Review</span>
    `;
  } else {
    stepper.innerHTML = '';
  }

  document.getElementById('transferStep1').classList.toggle('active', s === 1);
  document.getElementById('transferStep2').classList.toggle('active', s === 2);
  document.getElementById('transferStep3').classList.toggle('active', s === 3);
  document.getElementById('transferStepSuccess').classList.toggle('active', s === 5);

  document.getElementById('transferSeatsList').innerHTML = evt.seats
    .map((seat) => {
      const checked = transferState.selectedSeatIds.includes(seat.id);
      return `
        <label class="seat-check-row">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleSeatSelection('${seat.id}')" />
          <div>
            <strong>${escapeHtml(seat.sec)}</strong>
            <span class="seat-tier-txt">${escapeHtml(seat.tier || 'Regular')}</span>
          </div>
          <span>${escapeHtml(seat.row)}</span>
          <span>${escapeHtml(seat.seat)}</span>
        </label>
      `;
    })
    .join('');

  document.getElementById('btnStep1Continue').disabled = count === 0;
  if (s === 2) validateStep2();
  if (s === 3) renderReviewStep(evt);
}

function toggleSeatSelection(seatId) {
  const idx = transferState.selectedSeatIds.indexOf(seatId);
  if (idx >= 0) transferState.selectedSeatIds.splice(idx, 1);
  else transferState.selectedSeatIds.push(seatId);

  const count = transferState.selectedSeatIds.length;
  document.getElementById('transferSelectedCount').textContent = count;
  document.getElementById('transferSelectedCountReview').textContent = count;
  document.getElementById('btnStep1Continue').disabled = count === 0;
}

function applyRecentRecipient(val) {
  if (!val) return;
  const [full, email] = val.split('|');
  const [first, ...rest] = full.split(' ');
  document.getElementById('recFirstName').value = first || '';
  document.getElementById('recLastName').value = rest.join(' ') || '';
  document.getElementById('recEmail').value = email || '';
  document.getElementById('recConfirmEmail').value = email || '';
  validateStep2();
}

function fillFromContacts() {
  document.getElementById('recFirstName').value = 'Jordan';
  document.getElementById('recLastName').value = 'Taylor';
  document.getElementById('recEmail').value = 'jordan.taylor@example.com';
  document.getElementById('recConfirmEmail').value = 'jordan.taylor@example.com';
  validateStep2();
  showToast('Contact filled');
}

function validateStep2() {
  const fn = document.getElementById('recFirstName').value.trim();
  const ln = document.getElementById('recLastName').value.trim();
  const em = document.getElementById('recEmail').value.trim();
  const cem = document.getElementById('recConfirmEmail').value.trim();

  const mismatch = em && cem && em !== cem;
  document.getElementById('emailMismatchHint').classList.toggle('hidden', !mismatch);

  const valid = Boolean(fn && ln && em && cem && em === cem);
  document.getElementById('btnStep2Continue').disabled = !valid;
  return valid;
}

function goToTransferStep(stepNum) {
  if (stepNum === 2 && transferState.selectedSeatIds.length === 0) {
    showToast('Select at least one seat');
    return;
  }
  if (stepNum === 3) {
    if (!validateStep2()) return;
    transferState.recipient = {
      firstName: document.getElementById('recFirstName').value.trim(),
      lastName: document.getElementById('recLastName').value.trim(),
      email: document.getElementById('recEmail').value.trim(),
      message: document.getElementById('recMessage').value.trim()
    };
  }
  transferState.step = stepNum;
  renderTransferUI();
}

function handleTransferBack() {
  if (transferState.step === 2) goToTransferStep(1);
  else if (transferState.step === 3) goToTransferStep(2);
  else {
    transferState.step = 1;
    navigateTo('tickets');
  }
}

function renderReviewStep(evt) {
  const selectedSeats = evt.seats.filter((s) => transferState.selectedSeatIds.includes(s.id));
  document.getElementById('reviewTransferSeatsTable').innerHTML = `
    <div class="n-table-head">
      <span>Sec</span>
      <span>Row</span>
      <span>Seat</span>
    </div>
    ${selectedSeats
      .map(
        (s) => `
      <div class="n-table-row">
        <div>
          <span>${escapeHtml(s.sec)}</span>
          <span class="seat-tier-txt">${escapeHtml(s.tier || 'Regular')}</span>
        </div>
        <span>${escapeHtml(s.row)}</span>
        <span>${escapeHtml(s.seat)}</span>
      </div>
    `
      )
      .join('')}
  `;

  const r = transferState.recipient;
  document.getElementById('reviewRecipientName').textContent = `${r.firstName} ${r.lastName}`;
  document.getElementById('reviewRecipientEmail').textContent = r.email;
  const msgWrap = document.getElementById('reviewMessageWrap');
  if (r.message) {
    msgWrap.classList.remove('hidden');
    document.getElementById('reviewRecipientMessage').textContent = r.message;
  } else {
    msgWrap.classList.add('hidden');
  }
}

// ==================== VERIFY MODAL + 2.5s RANDOM CODE POP-UP ====================
function openVerifyModal() {
  document.getElementById('verifySendStage').classList.remove('hidden');
  document.getElementById('verifyCodeStage').classList.add('hidden');
  document.getElementById('verifyErrorText').classList.add('hidden');
  document.getElementById('verificationCodeInput').value = '';
  document.getElementById('verifyModal').classList.remove('hidden');
}

function closeVerifyModal(e) {
  if (e && e.target !== e.currentTarget) return;
  document.getElementById('verifyModal').classList.add('hidden');
  if (transferState.codeTimer) clearTimeout(transferState.codeTimer);
}

function triggerVerificationCode(channel) {
  document.getElementById('verifySendStage').classList.add('hidden');
  document.getElementById('verifyCodeStage').classList.remove('hidden');
  document.getElementById('verifyErrorText').classList.add('hidden');

  const statusEl = document.getElementById('codeWaitingStatus');
  statusEl.textContent = channel === 'voice' ? 'Calling with your verification code...' : 'Sending SMS verification code...';

  if (transferState.codeTimer) clearTimeout(transferState.codeTimer);

  const code = String(Math.floor(100000 + Math.random() * 900000));
  transferState.generatedCode = code;

  transferState.codeTimer = setTimeout(() => {
    statusEl.textContent = 'Verification code sent. Enter the 6-digit code below.';
    document.getElementById('smsPushText').innerHTML = `AXS: Your verification code is <strong>${code}</strong>. Don't share this code with anyone.`;
    document.getElementById('smsPushBanner').classList.remove('hidden');
  }, 2500);
}

function autoFillVerificationCode() {
  if (!transferState.generatedCode) return;
  document.getElementById('verificationCodeInput').value = transferState.generatedCode;
  document.getElementById('smsPushBanner').classList.add('hidden');
  document.getElementById('verifyErrorText').classList.add('hidden');
}

async function submitVerificationCode() {
  const entered = document.getElementById('verificationCodeInput').value.trim();
  if (!entered || entered !== transferState.generatedCode) {
    document.getElementById('verifyErrorText').classList.remove('hidden');
    return;
  }

  document.getElementById('smsPushBanner').classList.add('hidden');
  document.getElementById('verifyModal').classList.add('hidden');

  const evt = eventsData.find((e) => e.id === transferState.eventId);
  const transferredSeats = evt ? evt.seats.filter((s) => transferState.selectedSeatIds.includes(s.id)) : [];

  const receipt = {
    id: `TRF-${Date.now().toString().slice(-6)}`,
    event: evt ? evt.artist : 'Event',
    thumb: evt ? evt.thumb : 'assets/u2_banner.jpg',
    recipient: `${transferState.recipient.firstName} ${transferState.recipient.lastName} (${transferState.recipient.email})`,
    seats: transferredSeats.map((s) => `Sec ${s.sec}, Row ${s.row}, Seat ${s.seat}`).join(' • ')
  };

  transferHistory.unshift(receipt);
  saveLocalTransfers();
  if (sb && currentUser) {
    await sb.from('axs_transfers').insert({
      id: receipt.id,
      user_id: currentUser.id,
      event_name: receipt.event,
      recipient: receipt.recipient,
      seats: receipt.seats
    });
  }

  transferState.lastReceipt = receipt;
  transferState.step = 5;
  renderTransferUI();
}

function toggleTransferReceipt() {
  const box = document.getElementById('transferReceiptBox');
  const r = transferState.lastReceipt;
  if (!r) return;
  box.innerHTML = `
    <strong>Transfer ID:</strong> ${escapeHtml(r.id)}<br/>
    <strong>Event:</strong> ${escapeHtml(r.event)}<br/>
    <strong>Recipient:</strong> ${escapeHtml(r.recipient)}<br/>
    <strong>Seats:</strong> ${escapeHtml(r.seats)}
  `;
  box.classList.toggle('hidden');
}

function finishTransferFlow() {
  transferState.step = 1;
  document.getElementById('transferReceiptBox').classList.add('hidden');
  navigateTo('discover');
}

// ==================== SETTINGS: TICKET STUDIO (ADD / EDIT / DELETE + DEVICE IMAGE UPLOAD) ====================
function syncThumbPreview(url) {
  const preview = document.getElementById('formThumbPreview');
  if (preview) preview.src = (url || '').trim() || 'assets/u2_banner.jpg';
}

function applyEventPresetThumb(url) {
  document.getElementById('formThumb').value = url;
  syncThumbPreview(url);
}

function handleEventImageUpload(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      // Compress/resize cleanly so device photos save reliably in Supabase & localStorage
      const maxWidth = 900;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL('image/jpeg', 0.82);
      document.getElementById('formThumb').value = compressed;
      syncThumbPreview(compressed);
      showToast('Image loaded from device!');
    };
    img.onerror = () => {
      document.getElementById('formThumb').value = reader.result;
      syncThumbPreview(reader.result);
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function renderSettingsEventsList() {
  document.getElementById('manageEventsCount').textContent = `${eventsData.length} events`;
  document.getElementById('manageEventsList').innerHTML = eventsData
    .map(
      (evt) => `
      <div class="manage-row">
        <div class="manage-row-left">
          <img src="${escapeHtml(evt.thumb || 'assets/u2_banner.jpg')}" alt="" class="manage-row-thumb" />
          <div class="manage-row-info">
            <strong>${escapeHtml(evt.artist)} ${evt.featured ? '★' : ''}</strong>
            <span>${escapeHtml(evt.dateTime)} • ${escapeHtml(evt.venue)} (${evt.seats.length} ticket${evt.seats.length === 1 ? '' : 's'})</span>
          </div>
        </div>
        <div class="manage-row-btns">
          <button class="mini-btn" type="button" onclick="editEventInSettings('${evt.id}')">Edit</button>
          <button class="mini-btn del" type="button" onclick="deleteEventFromSettings('${evt.id}')">Delete</button>
        </div>
      </div>
    `
    )
    .join('');
}

async function saveEventFromSettings(e) {
  e.preventDefault();
  const editId = document.getElementById('editEventId').value;
  const artist = document.getElementById('formArtist').value.trim();
  const dateTime = document.getElementById('formDateTime').value.trim();
  const venue = document.getElementById('formVenue').value.trim();
  const city = document.getElementById('formCity').value.trim();
  const address = document.getElementById('formAddress')?.value.trim() || `${venue}, ${city}`;
  const genre = document.getElementById('formGenre')?.value || 'music';
  const tier = document.getElementById('formTier')?.value.trim() || 'Standard Admission';
  const sec = document.getElementById('formSec').value.trim() || 'GA';
  const row = document.getElementById('formRow').value.trim();
  const seatsRaw = document.getElementById('formSeats').value.trim() || '1';
  const gate = document.getElementById('formGate').value.trim() || 'MAIN ENTRANCE';
  const doors = document.getElementById('formDoors').value.trim() || '7:00 PM';
  const thumb = document.getElementById('formThumb').value.trim() || 'assets/u2_banner.jpg';
  const featured = document.getElementById('formFeatured').checked;

  const builtSeats = seatsRaw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((num, i) => ({
      id: `${editId || 'evt'}-s-${i}-${Date.now()}`,
      sec,
      row,
      seat: num,
      tier
    }));

  if (featured) {
    eventsData.forEach((ev) => { ev.featured = false; });
    if (sb && currentUser) {
      await sb.from('axs_events').update({ featured: false }).eq('user_id', currentUser.id);
    }
  }

  let savedEvt;
  if (editId) {
    const idx = eventsData.findIndex((ev) => ev.id === editId);
    if (idx !== -1) {
      eventsData[idx] = {
        ...eventsData[idx],
        artist,
        dateTime,
        venue,
        city,
        address,
        genre,
        gate,
        doors,
        thumb,
        featured,
        seats: builtSeats
      };
      savedEvt = eventsData[idx];
    }
  } else {
    savedEvt = {
      id: `evt-${Date.now()}`,
      artist,
      dateTime,
      venue,
      city,
      address,
      genre,
      gate,
      doors,
      thumb,
      featured,
      seats: builtSeats
    };
    eventsData.unshift(savedEvt);
  }

  saveLocalEvents(currentUser?.id);

  if (sb && currentUser && savedEvt) {
    const { error } = await sb.from('axs_events').upsert({
      id: savedEvt.id,
      user_id: currentUser.id,
      artist: savedEvt.artist,
      date_time: savedEvt.dateTime,
      doors: savedEvt.doors,
      venue: savedEvt.venue,
      city: savedEvt.city,
      address: savedEvt.address,
      gate: savedEvt.gate,
      thumb: savedEvt.thumb,
      genre: savedEvt.genre,
      featured: savedEvt.featured,
      seats: savedEvt.seats
    });
    if (error) {
      console.error('Supabase save event error:', error);
      showToast(`Saved locally (Sync error: ${error.message})`);
    } else {
      showToast(editId ? `Updated "${artist}" in your account` : `Saved "${artist}" to your account`);
    }
  } else {
    showToast(editId ? `Updated "${artist}"` : `Added "${artist}"`);
  }

  activeTicketEventId = savedEvt.id;
  resetEventForm();
  renderAllViews();
}

function editEventInSettings(eventId) {
  const evt = eventsData.find((e) => e.id === eventId);
  if (!evt) return;
  document.getElementById('editEventId').value = evt.id;
  document.getElementById('formArtist').value = evt.artist;
  document.getElementById('formDateTime').value = evt.dateTime;
  document.getElementById('formVenue').value = evt.venue;
  document.getElementById('formCity').value = evt.city;
  if (document.getElementById('formAddress')) document.getElementById('formAddress').value = evt.address || '';
  if (document.getElementById('formGenre')) document.getElementById('formGenre').value = evt.genre || 'music';
  if (document.getElementById('formTier')) document.getElementById('formTier').value = evt.seats[0]?.tier || 'Standard Admission';
  document.getElementById('formSec').value = evt.seats[0]?.sec || 'GA';
  document.getElementById('formRow').value = evt.seats[0]?.row || '';
  document.getElementById('formSeats').value = evt.seats.map((s) => s.seat).filter(Boolean).join(', ') || '1';
  document.getElementById('formGate').value = evt.gate || 'MAIN ENTRANCE';
  document.getElementById('formDoors').value = evt.doors || '7:00 PM';
  document.getElementById('formThumb').value = evt.thumb || 'assets/u2_banner.jpg';
  syncThumbPreview(evt.thumb || 'assets/u2_banner.jpg');
  document.getElementById('formFeatured').checked = Boolean(evt.featured);

  document.getElementById('eventFormHeading').textContent = `Edit Ticket — ${evt.artist}`;
  document.getElementById('saveEventSubmitBtn').textContent = 'Save Ticket Changes';
  document.getElementById('cancelEditEventBtn').classList.remove('hidden');

  const viewport = document.querySelector('.screen-viewport');
  if (viewport) viewport.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteEventFromSettings(eventId) {
  if (eventsData.length <= 1) {
    showToast('At least one event is required');
    return;
  }
  eventsData = eventsData.filter((e) => e.id !== eventId);
  if (activeTicketEventId === eventId) activeTicketEventId = eventsData[0].id;
  if (transferState.eventId === eventId) {
    transferState.eventId = eventsData[0].id;
    transferState.selectedSeatIds = eventsData[0].seats[0] ? [eventsData[0].seats[0].id] : [];
  }
  saveLocalEvents(currentUser?.id);

  if (sb && currentUser) {
    await sb.from('axs_events').delete().eq('id', eventId).eq('user_id', currentUser.id);
  }

  renderAllViews();
  showToast('Ticket deleted');
}

function resetEventForm() {
  document.getElementById('eventManagerForm').reset();
  document.getElementById('editEventId').value = '';
  document.getElementById('formThumb').value = 'assets/u2_banner.jpg';
  syncThumbPreview('assets/u2_banner.jpg');
  if (document.getElementById('formTier')) document.getElementById('formTier').value = 'Standard Admission';
  if (document.getElementById('formGate')) document.getElementById('formGate').value = 'MAIN ENTRANCE';
  document.getElementById('eventFormHeading').textContent = 'Ticket Studio — Add Ticket';
  document.getElementById('saveEventSubmitBtn').textContent = 'Add Ticket to Account';
  document.getElementById('cancelEditEventBtn').classList.add('hidden');
}

// ==================== UTILS ====================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toastBanner');
  el.textContent = msg;
  el.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
