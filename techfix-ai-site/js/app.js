// TechFix AI — Client-side State, AI Triage, Smart Estimator, Tracker, Email Alert, WhatsApp & Admin Panel
const STORAGE_KEY = 'techfix_ai_data_v1';

// 1) உங்க WhatsApp நம்பர் (country code 91 + 10 digits, space/plus வேண்டாம்)
const WHATSAPP_NUMBER = '919876543210';

// 2) விருப்பப்பட்டா web3forms.com-ல free access key வாங்கி இங்க போடுங்க (இல்லனா '' அப்படியே விடுங்க)
const WEB3FORMS_ACCESS_KEY = '';

const DEFAULT_DATA = {
  config: {
    name: 'TechFix AI',
    phone: '+91 98765 43210',
    availability: 'Sunday Doorstep Service • Chennai',
    area: 'Chennai (Nerkundram, Villivakkam & Nearby)',
    tagline: 'Fast doorstep screen, fan, speaker, RAM & SSD replacements in Chennai. Run an instant AI fault check, estimate repair costs, and book your Sunday slot online.',
    pin: '1234'
  },
  services: [
    {
      id: 'svc-1',
      title: 'Screen Replacement',
      price: '₹2,800 – ₹6,500',
      badge: 'Popular',
      desc: 'Cracked, flickering, dead-pixel, or blank LCD/LED display replacement with genuine compatible panels.'
    },
    {
      id: 'svc-2',
      title: 'Cooling Fan & Thermal Service',
      price: '₹900 – ₹1,800',
      badge: 'Doorstep',
      desc: 'Fix loud grinding fan noise, overheating, and auto-shutdowns with fan replacement & fresh thermal paste.'
    },
    {
      id: 'svc-3',
      title: 'Speaker Replacement',
      price: '₹800 – ₹1,600',
      badge: 'Doorstep',
      desc: 'Clear audio restoration for distorted, crackling, or completely silent internal laptop speakers.'
    },
    {
      id: 'svc-4',
      title: 'RAM & SSD Speed Upgrade',
      price: '₹1,800 – ₹4,500',
      badge: 'Boost',
      desc: 'Turn slow laptops lightning fast with NVMe/SATA SSD migration and DDR4/DDR5 RAM expansion.'
    },
    {
      id: 'svc-5',
      title: 'OS Install & Driver Fix',
      price: '₹400 – ₹800',
      badge: 'Fast',
      desc: 'Clean Windows 11/10 installation, driver setup, password reset, and basic data recovery.'
    },
    {
      id: 'svc-6',
      title: 'Chip-Level Motherboard Lab',
      price: 'Quote on Check',
      badge: 'Coming Soon',
      desc: 'Advanced 19V/3.3V/5V rail diagnostics, charging IC & MOSFET repairs (expanding full lab in 3–4 months).'
    }
  ],
  leads: [
    {
      id: 'TF-1001',
      name: 'Karthik Demo',
      phone: '9876500001',
      model: 'Lenovo IdeaPad Slim 3',
      service: 'Screen Replacement',
      area: 'Villivakkam',
      issue: 'Screen flickering after hinge pressure',
      status: 'New',
      date: '2026-12-19'
    }
  ]
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_DATA);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

let appData = loadData();

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

// Render Business Config
function renderConfig() {
  const c = appData.config;
  document.getElementById('nav-shop-name').textContent = c.name;
  document.getElementById('footer-shop-name').textContent = c.name;
  document.getElementById('hero-availability').textContent = c.availability;
  document.getElementById('hero-tagline').textContent = c.tagline;
  document.getElementById('hud-service-area').textContent = c.area;
  document.getElementById('contact-phone').textContent = c.phone;
  document.getElementById('contact-area').textContent = c.area;
  const digits = (WHATSAPP_NUMBER || c.phone).replace(/\D/g, '');
  document.getElementById('hero-whatsapp-link').href = `https://wa.me/${digits}?text=${encodeURIComponent('Hi! I need a laptop service slot on Sunday.')}`;

  // Admin form values
  document.getElementById('cfg-name').value = c.name;
  document.getElementById('cfg-phone').value = c.phone;
  document.getElementById('cfg-availability').value = c.availability;
  document.getElementById('cfg-area').value = c.area;
  document.getElementById('cfg-tagline').value = c.tagline;
  document.getElementById('cfg-pin').value = c.pin;
}

// Render Public Services Grid
function renderServices() {
  const grid = document.getElementById('services-grid');
  grid.innerHTML = appData.services.map(s => `
    <div class="glass-card service-card rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">${s.badge || 'Service'}</span>
          <span class="font-mono text-sm font-bold text-emerald-400">${s.price}</span>
        </div>
        <h3 class="text-lg font-bold text-white mb-2">${s.title}</h3>
        <p class="text-sm text-slate-400 leading-relaxed">${s.desc}</p>
      </div>
      <a href="#book" class="mt-5 inline-flex items-center text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition">
        Book This Service →
      </a>
    </div>
  `).join('');
}

// AI Symptom Diagnostic Engine
const AI_RULES = [
  {
    keywords: ['screen', 'display', 'flicker', 'crack', 'black', 'lines', 'broken', 'lcd', 'led'],
    title: 'Display Panel / eDP Cable Fault',
    service: 'Screen Replacement',
    desc: 'Symptoms point to a damaged LCD/LED panel or loose display flex cable. Screen replacement is typically done on-site within 45 minutes.',
    price: '₹2,800 – ₹6,500',
    time: '30 – 45 Mins',
    urgency: 'Medium',
    confidence: '94% Match'
  },
  {
    keywords: ['fan', 'heat', 'overheat', 'noise', 'sound', 'loud', 'hot', 'shutdown', 'thermal'],
    title: 'Thermal Fan / Cooling Assembly Issue',
    service: 'Fan / Overheating Service',
    desc: 'Dust blockage, dry thermal paste, or a worn cooling fan bearing is causing heat buildup or noise. Recommended servicing before CPU thermal damage.',
    price: '₹900 – ₹1,800',
    time: '45 – 60 Mins',
    urgency: 'High',
    confidence: '91% Match'
  },
  {
    keywords: ['speaker', 'audio', 'no sound', 'crackle', 'distort', 'volume'],
    title: 'Internal Speaker Module Fault',
    service: 'Speaker Replacement',
    desc: 'Likely torn speaker diaphragm or loose audio connector. Easily resolved with a replacement speaker pair or driver check.',
    price: '₹800 – ₹1,600',
    time: '30 Mins',
    urgency: 'Low',
    confidence: '90% Match'
  },
  {
    keywords: ['slow', 'lag', 'boot', 'hang', 'freeze', 'ssd', 'ram', 'windows', 'os'],
    title: 'Storage Bottleneck / OS Degradation',
    service: 'RAM / SSD Upgrade',
    desc: 'Upgrading from HDD to SSD or adding RAM boosts speed by 4x–8x. A clean Windows install with updated drivers can also restore responsiveness.',
    price: '₹1,800 – ₹4,500',
    time: '60 Mins',
    urgency: 'Low',
    confidence: '89% Match'
  },
  {
    keywords: ['dead', 'power', 'not turning', 'no light', 'motherboard', 'short', 'chip'],
    title: 'Power Rail / Motherboard Fault',
    service: 'Chip-Level Diagnosis',
    desc: 'This requires multimeter tracing across the 19V VIN, 3.3V/5V rails, charging IC, or input MOSFETs. Submit an inquiry for inspection.',
    price: '₹1,500 – ₹4,000',
    time: '1 – 2 Days (Lab)',
    urgency: 'High',
    confidence: '86% Match'
  }
];

let lastAiMatch = null;

function runAiDiagnostic() {
  const text = document.getElementById('ai-symptom-input').value.trim().toLowerCase();
  if (!text) return;
  let match = AI_RULES.find(r => r.keywords.some(k => text.includes(k)));
  if (!match) {
    match = {
      title: 'General Hardware / Software Triage',
      service: 'OS & Driver Troubleshooting',
      desc: 'Could not lock a single fault keyword. Book a Sunday doorstep inspection so we can diagnose it directly with tools.',
      price: '₹400 – ₹1,500',
      time: '45 Mins',
      urgency: 'Medium',
      confidence: '75% Match'
    };
  }
  lastAiMatch = match;
  document.getElementById('ai-result-title').textContent = match.title;
  document.getElementById('ai-result-desc').textContent = match.desc;
  document.getElementById('ai-result-price').textContent = match.price;
  document.getElementById('ai-result-time').textContent = match.time;
  document.getElementById('ai-result-urgency').textContent = match.urgency;
  document.getElementById('ai-confidence-badge').textContent = match.confidence;
  document.getElementById('ai-scan-result').classList.remove('hidden');
}

document.querySelectorAll('.symptom-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('ai-symptom-input').value = btn.dataset.symptom;
    runAiDiagnostic();
  });
});
document.getElementById('run-ai-scan-btn').addEventListener('click', runAiDiagnostic);

document.getElementById('prefill-booking-btn').addEventListener('click', () => {
  if (!lastAiMatch) return;
  document.getElementById('lead-service').value = lastAiMatch.service;
  document.getElementById('lead-issue').value = document.getElementById('ai-symptom-input').value;
  document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
});

// Smart Estimator
function updateEstimate() {
  const mult = parseFloat(document.getElementById('est-brand').value);
  const [minS, maxS] = document.getElementById('est-service').value.split('-').map(Number);
  const doorstep = document.getElementById('est-doorstep').checked ? 250 : 0;
  const min = Math.round((minS * mult + doorstep) / 50) * 50;
  const max = Math.round((maxS * mult + doorstep) / 50) * 50;
  document.getElementById('est-output').textContent = `₹${min.toLocaleString('en-IN')} – ₹${max.toLocaleString('en-IN')}`;
}
['est-brand', 'est-service', 'est-doorstep'].forEach(id => {
  document.getElementById(id).addEventListener('change', updateEstimate);
});

// Live Ticket Tracker
document.getElementById('tracker-search-btn').addEventListener('click', () => {
  const q = document.getElementById('tracker-query').value.trim().toLowerCase();
  const box = document.getElementById('tracker-result');
  box.classList.remove('hidden');
  const found = appData.leads.find(l => l.id.toLowerCase() === q || l.phone.includes(q));
  if (!found) {
    box.innerHTML = `<p class="text-rose-400">No ticket found for "${q}". Check your Ticket ID or phone number.</p>`;
    return;
  }
  const color = found.status === 'Completed' ? 'text-emerald-400' : found.status === 'Contacted' ? 'text-cyan-400' : 'text-amber-400';
  box.innerHTML = `
    <div class="flex flex-wrap justify-between gap-2">
      <div>
        <p class="font-mono text-xs text-slate-400">TICKET: <span class="text-white font-bold">${found.id}</span></p>
        <p class="font-bold text-white mt-0.5">${found.service} — ${found.model || 'Laptop'}</p>
        <p class="text-xs text-slate-400 mt-0.5">Area: ${found.area || 'Chennai'} • Date: ${found.date}</p>
      </div>
      <div class="text-right">
        <p class="text-[11px] font-mono text-slate-400">STATUS</p>
        <p class="font-bold font-mono ${color}">${found.status.toUpperCase()}</p>
      </div>
    </div>
  `;
});

// Booking Form Submission (Save Local + Silent Email Alert + WhatsApp Redirect)
document.getElementById('booking-form').addEventListener('submit', async e => {
  e.preventDefault();

  const ticketId = 'TF-' + (1001 + appData.leads.length);
  const name = document.getElementById('lead-name').value.trim();
  const phone = document.getElementById('lead-phone').value.trim();
  const model = document.getElementById('lead-model').value.trim() || 'Not specified';
  const service = document.getElementById('lead-service').value;
  const area = document.getElementById('lead-area').value.trim() || 'Chennai';
  const issue = document.getElementById('lead-issue').value.trim() || 'Not specified';

  const newLead = {
    id: ticketId,
    name,
    phone,
    model,
    service,
    area,
    issue,
    status: 'New',
    date: new Date().toISOString().slice(0, 10)
  };

  appData.leads.unshift(newLead);
  saveData();

  // Silent automatic email backup (if Web3Forms key is configured)
  if (WEB3FORMS_ACCESS_KEY) {
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Laptop Lead ${ticketId} — ${service}`,
          ticket_id: ticketId,
          name,
          phone,
          model,
          service,
          area,
          issue
        })
      });
    } catch {
      // Ignore network errors so WhatsApp flow still works
    }
  }

  const message = [
    '*New Laptop Service Request*',
    `Ticket ID: ${ticketId}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Laptop Model: ${model}`,
    `Service: ${service}`,
    `Area: ${area}`,
    `Issue: ${issue}`
  ].join('\n');

  const waNumber = (WHATSAPP_NUMBER || appData.config.phone).replace(/\D/g, '');
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  e.target.reset();
  const msg = document.getElementById('booking-success');
  msg.classList.remove('hidden');
  msg.innerHTML = `Ticket <strong class="font-mono text-white">${ticketId}</strong> created! Opening WhatsApp... <a href="${waUrl}" target="_blank" rel="noopener" class="underline text-emerald-300 ml-1">Open manually</a>`;

  const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
  if (!popup) {
    window.location.href = waUrl;
  }
});

// Admin Panel Logic
const customerView = document.getElementById('customer-view');
const adminView = document.getElementById('admin-view');
const adminPinGate = document.getElementById('admin-pin-gate');
const adminContent = document.getElementById('admin-content');

document.getElementById('open-admin-btn').addEventListener('click', () => {
  customerView.classList.add('hidden');
  adminView.classList.remove('hidden');
});
document.getElementById('close-admin-btn').addEventListener('click', () => {
  adminView.classList.add('hidden');
  customerView.classList.remove('hidden');
  renderConfig();
  renderServices();
});
document.getElementById('admin-pin-submit').addEventListener('click', () => {
  const val = document.getElementById('admin-pin-input').value.trim();
  if (val === appData.config.pin) {
    adminPinGate.classList.add('hidden');
    adminContent.classList.remove('hidden');
    document.getElementById('admin-pin-error').classList.add('hidden');
    renderAdminLeads();
    renderAdminServices();
  } else {
    document.getElementById('admin-pin-error').classList.remove('hidden');
  }
});

// Admin Tabs
document.querySelectorAll('.admin-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab').forEach(t => {
      t.className = 'admin-tab px-4 py-2 rounded-lg text-xs font-semibold bg-white/5 text-slate-300 hover:bg-white/10';
    });
    tab.className = 'admin-tab px-4 py-2 rounded-lg text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40';
    document.querySelectorAll('.admin-panel-tab').forEach(p => p.classList.add('hidden'));
    document.getElementById('tab-' + tab.dataset.tab).classList.remove('hidden');
  });
});

function renderAdminLeads() {
  document.getElementById('stat-total-leads').textContent = appData.leads.length;
  document.getElementById('stat-new-leads').textContent = appData.leads.filter(l => l.status === 'New').length;
  document.getElementById('stat-done-leads').textContent = appData.leads.filter(l => l.status === 'Completed').length;

  const list = document.getElementById('admin-leads-list');
  if (!appData.leads.length) {
    list.innerHTML = `<p class="text-sm text-slate-400">No leads yet.</p>`;
    return;
  }
  list.innerHTML = appData.leads.map((l, idx) => `
    <div class="glass-card p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div class="text-sm">
        <p class="font-mono text-xs text-cyan-300">${l.id} • ${l.date}</p>
        <p class="font-bold text-white">${l.name} <span class="text-slate-400 font-normal">(${l.phone})</span></p>
        <p class="text-slate-300 text-xs mt-0.5">${l.service} • ${l.model || 'Model N/A'} • ${l.area || 'Chennai'}</p>
        ${l.issue ? `<p class="text-slate-400 text-xs mt-1">"${l.issue}"</p>` : ''}
      </div>
      <div class="flex items-center gap-2">
        <select data-idx="${idx}" class="lead-status-select bg-black/60 border border-white/20 rounded-lg px-2.5 py-1.5 text-xs text-white">
          <option value="New" ${l.status === 'New' ? 'selected' : ''}>New</option>
          <option value="Contacted" ${l.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
          <option value="Completed" ${l.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
        <button data-idx="${idx}" class="delete-lead-btn px-2.5 py-1.5 rounded-lg text-xs bg-rose-500/15 text-rose-300 border border-rose-500/30 hover:bg-rose-500/25">Delete</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.lead-status-select').forEach(sel => {
    sel.addEventListener('change', () => {
      appData.leads[sel.dataset.idx].status = sel.value;
      saveData();
      renderAdminLeads();
    });
  });
  document.querySelectorAll('.delete-lead-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appData.leads.splice(btn.dataset.idx, 1);
      saveData();
      renderAdminLeads();
    });
  });
}

// Save Business Details
document.getElementById('admin-business-form').addEventListener('submit', e => {
  e.preventDefault();
  appData.config.name = document.getElementById('cfg-name').value.trim();
  appData.config.phone = document.getElementById('cfg-phone').value.trim();
  appData.config.availability = document.getElementById('cfg-availability').value.trim();
  appData.config.area = document.getElementById('cfg-area').value.trim();
  appData.config.tagline = document.getElementById('cfg-tagline').value.trim();
  appData.config.pin = document.getElementById('cfg-pin').value.trim() || '1234';
  saveData();
  renderConfig();
  const msg = document.getElementById('cfg-saved-msg');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 2000);
});

// Admin Services Manager
function renderAdminServices() {
  const list = document.getElementById('admin-services-list');
  list.innerHTML = appData.services.map((s, idx) => `
    <div class="glass-card p-4 rounded-xl border border-white/10 flex justify-between gap-3">
      <div>
        <p class="font-bold text-white text-sm">${s.title} <span class="text-emerald-400 font-mono text-xs ml-1">${s.price}</span></p>
        <p class="text-xs text-slate-400 mt-1">${s.desc}</p>
      </div>
      <button data-idx="${idx}" class="delete-svc-btn text-xs text-rose-400 hover:text-rose-300 self-start">Remove</button>
    </div>
  `).join('');
  document.querySelectorAll('.delete-svc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appData.services.splice(btn.dataset.idx, 1);
      saveData();
      renderAdminServices();
      renderServices();
    });
  });
}

document.getElementById('add-service-form').addEventListener('submit', e => {
  e.preventDefault();
  appData.services.push({
    id: 'svc-' + Date.now(),
    title: document.getElementById('svc-title').value.trim(),
    price: document.getElementById('svc-price').value.trim(),
    badge: document.getElementById('svc-badge').value.trim() || 'Service',
    desc: document.getElementById('svc-desc').value.trim()
  });
  saveData();
  e.target.reset();
  renderAdminServices();
  renderServices();
});

// Export Backup JSON
document.getElementById('export-data-btn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(appData, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'techfix-backup.json';
  a.click();
});

// Floating AI Assistant Widget
const chatWidget = document.getElementById('ai-chat-widget');
document.getElementById('toggle-ai-chat-btn').addEventListener('click', () => chatWidget.classList.toggle('hidden'));
document.getElementById('close-ai-chat-btn').addEventListener('click', () => chatWidget.classList.add('hidden'));

document.getElementById('ai-chat-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('ai-chat-input');
  const q = input.value.trim();
  if (!q) return;
  const msgs = document.getElementById('ai-chat-messages');
  msgs.innerHTML += `<div class="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-100 ml-8">${q}</div>`;
  input.value = '';
  const ql = q.toLowerCase();
  let reply = "I can help with Screen, Fan, Speaker, RAM/SSD upgrades, or Sunday doorstep booking in Chennai. Use the AI Diagnostic section above for a quick check!";
  if (ql.includes('sunday') || ql.includes('slot') || ql.includes('book') || ql.includes('time')) {
    reply = "Sunday doorstep slots are open 9 AM – 8 PM in Chennai. Fill the booking form below to get an instant Ticket ID!";
  } else if (ql.includes('price') || ql.includes('cost') || ql.includes('rate')) {
    reply = "Screen replacement starts around ₹2,800, Fan/Thermal service ₹900+, Speakers ₹800+, and OS install ₹400+. Check the Smart Estimator for your brand!";
  } else if (ql.includes('chip') || ql.includes('motherboard') || ql.includes('dead')) {
    reply = "We currently handle basic power/fault diagnosis and are expanding full chip-level motherboard repair lab services within 3–4 months.";
  }
  setTimeout(() => {
    msgs.innerHTML += `<div class="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 mr-8">${reply}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 300);
});

// Init
document.getElementById('footer-year').textContent = new Date().getFullYear();
renderConfig();
renderServices();
updateEstimate();
