const ARCH_VIEWS = {
  fullstack: {
    nodes: [
      { tag: 'FRONTEND', title: 'Vue 3 + Pinia', sub: 'Multi-portal SPAs, RBAC, i18n' },
      { tag: 'BACKEND', title: 'Laravel 11 API', sub: 'Sanctum, Queues, Security P1/P2' },
      { tag: 'DATA LAYER', title: 'MySQL + Search', sub: 'Typesense, S3 / R2 / GCS' },
    ],
    code: `<span class="code-com">// Production Full-Stack Delivery</span>
<span class="code-key">const</span> engineer = {
  role: <span class="code-str">"Full-Stack Developer (Laravel &amp; Vue.js)"</span>,
  livePlatforms: <span class="code-num">10</span>,
  portalsBuilt: [<span class="code-str">"Admin"</span>, <span class="code-str">"Vendor"</span>, <span class="code-str">"Shipper"</span>, <span class="code-str">"Carrier"</span>],
  securityAudit: <span class="code-str">"P1/P2 Hardened ✓"</span>
};`,
  },
  integrations: {
    nodes: [
      { tag: 'PAYMENTS', title: '4 Gateways', sub: 'Paymob, Moyasar, Tap, Noon' },
      { tag: 'ERP & TAX', title: 'Accounting Sync', sub: 'Odoo, Daftra, Wafeq' },
      { tag: 'LOGISTICS', title: 'Fulfillment', sub: 'Salasa, Salla, Wasl / Bayan' },
    ],
    code: `<span class="code-com">// Automated Billing &amp; Fulfillment Orchestrator</span>
<span class="code-key">POST</span> /api/webhooks/payment <span class="code-com">→ verified</span>
  ├─► <span class="code-str">Snapshot hierarchical vendor commission</span>
  ├─► <span class="code-str">Sync tax invoice (Odoo / Daftra / Wafeq)</span>
  └─► <span class="code-str">Dispatch fulfillment &amp; FCM notification</span>`,
  },
  realtime: {
    nodes: [
      { tag: 'GPS & MAPS', title: 'Google + Mapbox', sub: 'Live fleet, route playback, SOS' },
      { tag: 'REAL-TIME', title: 'Pusher / Echo', sub: 'Private channels, geofencing' },
      { tag: 'AI VOICE', title: 'GPT + WebRTC', sub: 'ElevenLabs TTS, Simli Avatar' },
    ],
    code: `<span class="code-com">// Live Telemetry &amp; AI Pipelines</span>
channel(<span class="code-str">"private-guard.tracking"</span>)
  .listen(<span class="code-str">"LocationUpdated"</span>, updateMapboxMarker)
  .listen(<span class="code-str">"OutOfZoneAlert"</span>, triggerAutoCheckout)
  .listen(<span class="code-str">"SOSBroadcast"</span>, notifyClientsLive);`,
  },
};

const PROJECTS = [
  {
    id: 'secu',
    title: 'SECU — Security Guard Operations & PMO Platform',
    eyebrow: 'REAL-TIME TRACKING · LARAVEL + VUE 3',
    categories: ['fullstack'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Google Play ↗',
    liveUrl: 'https://play.google.com/store/apps/details?id=secu.sa&hl=en',
    summary:
      'Enterprise security guard operations and PMO platform featuring real-time GPS tracking, geofencing, shift contracts, and incident response.',
    cardBullets: [
      'Built Vue 3 live-tracking & routing map apps (Mapbox + Pusher private channels) with playback, geofencing auto-checkout, and SOS broadcasts.',
      'Delivered Trip Contracts, PMO phases/logs, UTC/local overnight shift validation, GCS streaming, and Google Play Integrity.',
    ],
    modalSummary:
      'Large-scale enterprise security operations platform managing field guards, client sites, PMO projects, and real-time operational safety across mobile and web portals.',
    modalHighlights: [
      'Engineered Vue 3 live-tracking and routing map applications using Mapbox and Pusher private channels with historical route playback, waypoint builders, offline alerts, and geofencing out-of-zone auto-checkout.',
      'Implemented live SOS emergency alert broadcasting to clients alongside Trip Contracts, PMO project phases, and categorized project logs with attachments.',
      'Solved timezone-aware UTC/local overnight shift validation, integrated Google Cloud Storage (GCS) media streaming with Uniform Bucket-Level Access, and added Google Play Integrity verification.',
    ],
    stack: ['Laravel', 'Vue 3', 'Livewire', 'Mapbox', 'Pusher', 'Google Cloud Storage', 'Firebase FCM', 'mPDF'],
  },
  {
    id: 'pawsket',
    title: 'Pawsket & Pawsket Care — Pet E-Commerce & Booking',
    eyebrow: 'E-COMMERCE & SERVICE BOOKING · LARAVEL + VUE 3',
    categories: ['fullstack'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Live Site ↗',
    liveUrl: 'https://pawsket.com/',
    summary:
      'Production pet e-commerce platform expanded with a complete end-to-end pet-care service booking vertical (grooming & boarding).',
    cardBullets: [
      'Architected the Service Booking module (Pawsket Care) in Laravel & Vue 3: cart, availability, dual pet-size pricing, add-ons, and vendor approvals.',
      'Built hierarchical vendor commission snapshots, wallet refunds, Paymob saved cards, Vue 3 Delivery Zones, and Odoo sync.',
    ],
    modalSummary:
      'High-traffic pet e-commerce marketplace and service-booking platform (Pawsket Care) connecting pet owners with grooming and boarding providers.',
    modalHighlights: [
      'Architected the end-to-end Service Booking module across Laravel APIs and Vue 3 Admin/Vendor dashboards: booking cart, boarding/grooming availability filtering, dual pet-size pricing, add-ons, extra charges, and vendor onboarding.',
      'Implemented hierarchical vendor commission snapshots, automated wallet refunds, booking status email/push notifications, and comprehensive vendor financial reports—eliminating manual payout discrepancies.',
      'Integrated Paymob saved cards and wallet deposits, built a Vue 3 Delivery Zone management dashboard, refined cashback/promo rules, and maintained Odoo ERP order sync and Cloudflare R2 storage.',
    ],
    stack: ['Laravel', 'Vue 3', 'Pinia', 'Tailwind CSS', 'Paymob', 'Typesense', 'Odoo ERP', 'Cloudflare R2'],
  },
  {
    id: 'speakbetter',
    title: 'SpeakBetter — AI Interactive English Learning Platform',
    eyebrow: 'AI VIRTUAL TUTOR · FULL-STACK VUE 3 + LARAVEL',
    categories: ['fullstack', 'ai-edtech'],
    visibility: 'public',
    badgeLabel: 'PUBLIC REPO',
    liveLabel: 'Live Site ↗',
    liveUrl: 'https://speakbetter.me/',
    githubBackend: 'https://github.com/mennazm/Interactive_learning',
    githubFrontend: 'https://github.com/mennazm/Interactive_learning_frontend',
    summary:
      'End-to-end AI conversational English tutor with cloned-voice TTS, lip-synced WebRTC avatar, and real-time corrective feedback.',
    cardBullets: [
      'Built both the Vue 3 student web app and Laravel/Filament backend integrating OpenAI GPT, ElevenLabs TTS, and Simli AI WebRTC avatar.',
      'Enabled live spoken English practice and per-turn accuracy analytics for 120 students across 5 schools in a university study.',
    ],
    modalSummary:
      'Full-stack AI language learning environment built from scratch for a King Khalid University research study investigating AI-assisted spoken English practice (CEFR B1).',
    modalHighlights: [
      'Built the Vue 3 student SPA with Web Speech API voice input, real-time lip-synced Simli AI WebRTC avatar with canvas chroma-keying, audio/mic state sync, and 8 real-life conversational scenarios.',
      'Built the Laravel & Filament backend orchestrating OpenAI GPT conversation turns, ElevenLabs cloned-voice TTS, automatic grammar corrective feedback (recast, clarification, model), and session cleanup.',
      'Delivered a Filament admin dashboard with a session conversation viewer and per-turn accuracy/duration analytics used across 120 students in 5 schools.',
    ],
    stack: ['Vue 3', 'Vite', 'Laravel', 'Filament', 'OpenAI GPT', 'ElevenLabs TTS', 'Simli AI', 'WebRTC', 'Web Speech API'],
  },
  {
    id: 'masra',
    title: 'Masra — B2B Logistics & Freight Platform',
    eyebrow: 'B2B LOGISTICS · MULTI-PORTAL LARAVEL + VUE 3',
    categories: ['fullstack'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Live Portal ↗',
    liveUrl: 'https://dashboard.masra.app/',
    summary:
      'Multi-portal freight & logistics platform powering Admin, Shipper, and Carrier Company operations with wallet settlements and live tracking.',
    cardBullets: [
      'Built Vue 3 & Laravel modules across 3 portals: shipper sub-accounts, workspace switching, bulk publishing, consolidated/partial invoicing, and Wafeq sync.',
      'Migrated fleet/shipment tracking to Google Maps, added AR/EN/UR localization, and closed P1/P2 API security audit findings.',
    ],
    modalSummary:
      'B2B logistics marketplace streamlining shipment publishing, carrier bidding, invoicing, wallet settlements, and public tracking across Saudi freight operations.',
    modalHighlights: [
      'Engineered full-stack Vue 3 & Laravel workflows across Admin, Shipper, and Carrier portals—including granular shipper employee sub-accounts, workspace switching, bulk order publishing, and Arabic/English/Urdu localization.',
      'Built financial workflows covering consolidated invoicing, partial/deferred invoice payments, carrier wallet deposits/withdrawals, batch settlements, and Wafeq accounting integration.',
      'Migrated fleet and public shipment tracking from Mapbox to Google Maps and led P1/P2 API security hardening (OTP-verified password resets, strict RBAC, ownership validation, and request-size bounds).',
    ],
    stack: ['Laravel 11', 'Vue 3', 'Pinia', 'Tailwind CSS', 'Google Maps', 'Pusher', 'Noon Payments', 'Wafeq'],
  },
  {
    id: 'jeblah',
    title: 'Jeblah — Tourism Experiences & E-Commerce Marketplace',
    eyebrow: 'MARKETPLACE · LARAVEL 11 + VUE 3',
    categories: ['fullstack'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Google Play ↗',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.neop.jeblah&hl=en',
    summary:
      'Tourism experience booking and e-commerce marketplace featuring dual Admin/Provider Vue 3 dashboards, subscriptions, and loyalty points.',
    cardBullets: [
      'Built Vue 3 Admin & Provider dashboards and APIs for experience bookings, membership subscriptions, loyalty points, wallets/payouts, and PDF/Excel reports.',
      'Integrated Moyasar payment webhooks and a multilingual Notification Center (FCM, SendGrid, Msegat SMS).',
    ],
    modalSummary:
      'Dual-sided tourism experiences and retail marketplace connecting travelers with local experience providers and curated products.',
    modalHighlights: [
      'Developed full-stack Vue 3 Admin and Provider dashboards alongside RESTful APIs for experience bookings, stock-filtered product variants, order management, and analytics/PDF/Excel exports.',
      'Built the complete membership subscription lifecycle (new, renew, upgrade, cancel, benefit usage tracking), loyalty points engine, and provider wallet & payout request workflows.',
      'Integrated Moyasar payment gateway with strategy-based webhook orchestrators and built a multilingual promotional Notification Center across FCM push, SendGrid email, and Msegat SMS.',
    ],
    stack: ['Laravel 11', 'Vue 3', 'Pinia', 'Vue Router', 'Bootstrap', 'Moyasar', 'Pusher', 'FCM', 'mPDF'],
  },
  {
    id: 'abajora',
    title: 'Abajora — E-Commerce Storefront & Multilingual CMS',
    eyebrow: 'BACKEND ARCHITECTURE & CMS · LARAVEL',
    categories: ['backend-cms'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Live Site ↗',
    liveUrl: 'https://abajora.com.sa/',
    summary:
      'Custom schema-validated multilingual CMS and e-commerce backend with automated payment, tax invoicing, and warehouse fulfillment sync.',
    cardBullets: [
      'Built a dynamic multilingual CMS with cross-locale syncing, shipping zones/rates, order/geo analytics, canonical sitemaps, and 301 slug redirects.',
      'Automated checkout, invoicing, and fulfillment via Tap, Daftra, Salasa, Salla, and Snapchat CAPI.',
    ],
    modalSummary:
      'Scalable e-commerce and editorial content platform combining a dynamic schema-driven CMS with end-to-end Saudi retail and fulfillment integrations.',
    modalHighlights: [
      'Engineered a schema-validated multilingual CMS with cross-locale relation/date syncing, reusable sections, podcast/episode ordering, and scheduled promotional popups.',
      'Integrated Tap payment webhooks, Daftra automated invoicing & tax synchronization, Salasa fulfillment/inventory sync, Salla product sync, and Snapchat Conversion API (CAPI).',
      'Built configurable shipping zones/rates, related products, canonical country/city order analytics, sitemap auditing, and admin-managed 301 slug redirects.',
    ],
    stack: ['Laravel', 'MySQL', 'Tap Payments', 'Daftra ERP', 'Salasa Fulfillment', 'Salla', 'Snapchat CAPI'],
  },
  {
    id: 'neop-cms',
    title: 'NEOP Corporate Platform & Admin CMS',
    eyebrow: 'FILAMENT 3 CMS · LARAVEL 11',
    categories: ['backend-cms'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Live Site ↗',
    liveUrl: 'https://neop.sa/',
    summary:
      'Modern corporate website backend powered by Filament 3 with a dynamic section builder, lead intake, and technical SEO tooling.',
    cardBullets: [
      'Built a Filament 3 CMS with dynamic auto-grid page sections, multilingual blog/portfolio/careers modules, and analytics widgets.',
      'Implemented security-scan lead intake with UTM tracking and custom JSON-LD SEO schema across content models.',
    ],
    modalSummary:
      'Enterprise Filament 3 CMS enabling non-technical marketing and editorial teams to manage corporate pages, case studies, careers, and SEO independently.',
    modalHighlights: [
      'Developed custom Filament 3 resources, relation managers, dark-mode theming, and a flexible auto-grid page/section builder.',
      'Implemented a security-scan lead intake workflow capturing UTM attribution alongside multilingual blog, portfolio, team, and careers modules.',
      'Built comprehensive SEO metadata tooling including custom JSON-LD schema, author profiles, and automatic lowercase URL canonicalization.',
    ],
    stack: ['Laravel 11', 'Filament 3', 'Tailwind CSS', 'MySQL', 'Spatie Translatable', 'Spatie Media'],
  },
  {
    id: 'more-english',
    title: 'More English — EdTech LMS Platform',
    eyebrow: 'EDTECH LMS · LARAVEL + INERTIA + VUE 3',
    categories: ['fullstack', 'ai-edtech'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Live Site ↗',
    liveUrl: 'https://more-english.net/',
    summary:
      'Online English learning management system with classrooms, course bundles, live sessions, question banks, and parent portals.',
    cardBullets: [
      'Built classrooms, lessons, course bundles, live sessions, question banks, quizzes, and parent monitoring portals.',
      'Implemented OTP authentication, coupon/points rewards, real-time WebSockets, and payment workflows.',
    ],
    modalSummary:
      'Production EdTech LMS developed at Pix Byte Company supporting structured English courses, interactive assessments, and student-parent engagement.',
    modalHighlights: [
      'Built core LMS features including classrooms, lessons, course bundles, live sessions, attendance tracking, and rich question banks/quizzes.',
      'Implemented student journeys, points/coupons, parent portals, OTP verification flows, and payment integrations.',
      'Worked across Laravel, Inertia.js, Vue 3, and Laravel WebSockets for responsive interactive teaching and student views.',
    ],
    stack: ['Laravel', 'Inertia.js', 'Vue 3', 'MySQL', 'WebSockets', 'Spatie Permission'],
  },
  {
    id: 'nir-edu',
    title: 'NIR Edu — Student Learning & Assessment LMS',
    eyebrow: 'EDTECH LMS · LARAVEL + INERTIA + VUE 3',
    categories: ['fullstack', 'ai-edtech'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Live Site ↗',
    liveUrl: 'https://nir-edu.com/',
    summary:
      'Interactive educational platform powering structured student learning journeys, quizzes, attendance, and gamified points.',
    cardBullets: [
      'Delivered student learning journeys, classroom schedules, question banks, quizzes, and automated grading workflows.',
      'Built points/redemption settings, parent dashboards, and real-time notifications using Laravel, Inertia.js, and Vue 3.',
    ],
    modalSummary:
      'Comprehensive EdTech LMS developed at Pix Byte Company serving students, instructors, and parents with structured courses and assessment analytics.',
    modalHighlights: [
      'Implemented classroom management, lesson completion tracking, question banks, timed quizzes, and student journey progress views.',
      'Built gamified points, coupons, gift redemptions, attendance tracking, and parent access portals.',
      'Maintained RBAC permissions, activity logs, Excel imports/exports, and interactive Vue 3 / Inertia.js interfaces.',
    ],
    stack: ['Laravel', 'Inertia.js', 'Vue 3', 'MySQL', 'WebSockets', 'Maatwebsite Excel'],
  },
  {
    id: 'office-boy',
    title: 'Office Boy — Workplace Order Management App',
    eyebrow: 'BACKEND & LIVEWIRE · LARAVEL + FCM',
    categories: ['backend-cms'],
    visibility: 'private',
    badgeLabel: 'PRIVATE CODE',
    liveLabel: 'Google Play ↗',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.pixbyte.office.boy',
    summary:
      'Workplace hospitality ordering backend and admin dashboard connecting office staff with real-time order customization and push alerts.',
    cardBullets: [
      'Built customizable product options, order & user management APIs, and a Livewire admin dashboard.',
      'Integrated Firebase Cloud Messaging (FCM) for real-time order status push notifications on Google Play.',
    ],
    modalSummary:
      'Mobile-backed workplace ordering platform built at Pix Byte Company to streamline internal beverage and hospitality requests across office teams.',
    modalHighlights: [
      'Designed and implemented RESTful APIs for products, customizable options (e.g., sugar/size preferences), orders, and user authentication.',
      'Built the Livewire admin dashboard for managing products, staff accounts, and incoming workplace orders.',
      'Integrated Firebase Cloud Messaging (FCM) to deliver instant push notifications across the Android app.',
    ],
    stack: ['Laravel', 'Livewire', 'MySQL', 'Sanctum', 'Firebase FCM'],
  },
];

// Render Interactive Architecture Console
const archPanel = document.getElementById('arch-panel');
const archTabs = document.querySelectorAll('.console-tab');

function renderArch(key) {
  const data = ARCH_VIEWS[key];
  if (!data || !archPanel) return;
  archPanel.innerHTML = `
    <div class="arch-nodes">
      ${data.nodes
        .map(
          (n) => `
        <div class="arch-node">
          <span class="arch-node-tag">${n.tag}</span>
          <span class="arch-node-title">${n.title}</span>
          <span class="arch-node-sub">${n.sub}</span>
        </div>`
        )
        .join('')}
    </div>
    <pre class="arch-code"><code>${data.code}</code></pre>
  `;
}

archTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    archTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderArch(tab.dataset.arch);
  });
});

renderArch('fullstack');

// Render Projects Grid + Filter
const projectsGrid = document.getElementById('projects-grid');
const filterTabs = document.querySelectorAll('.filter-tab');

function renderProjects(filter = 'all') {
  const list =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="card project-card">
        <div class="card-top-row">
          <span class="eyebrow-sm">${p.eyebrow}</span>
          <span class="badge ${p.visibility === 'public' ? 'badge-live' : 'badge-private'}">${p.badgeLabel}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="project-summary">${p.summary}</p>
        <ul class="bullet-list">
          ${p.cardBullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
        <div class="pill-group">
          ${p.stack.slice(0, 5).map((s) => `<span class="tech-pill">${s}</span>`).join('')}
        </div>
        <div class="project-footer">
          <button class="details-btn" type="button" data-project-id="${p.id}">View Details</button>
          <a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="live-link">${p.liveLabel}</a>
        </div>
      </article>
    `
    )
    .join('');

  projectsGrid.querySelectorAll('.details-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.projectId));
  });
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderProjects(tab.dataset.filter);
  });
});

renderProjects('all');

// Project Detail Modal
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalEyebrow = document.getElementById('modal-eyebrow');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalHighlights = document.getElementById('modal-highlights');
const modalStack = document.getElementById('modal-stack');
const modalFooter = document.getElementById('modal-footer');

function openModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  modalEyebrow.textContent = p.eyebrow;
  modalBadge.textContent = p.badgeLabel;
  modalBadge.className = `badge ${p.visibility === 'public' ? 'badge-live' : 'badge-private'}`;
  modalTitle.textContent = p.title;
  modalSummary.textContent = p.modalSummary;
  modalHighlights.innerHTML = p.modalHighlights.map((h) => `<li>${h}</li>`).join('');
  modalStack.innerHTML = p.stack.map((s) => `<span class="tech-pill">${s}</span>`).join('');

  let footerHtml = `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${p.liveLabel}</a>`;
  if (p.visibility === 'public') {
    if (p.githubBackend) {
      footerHtml += `<a href="${p.githubBackend}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Backend Repo ↗</a>`;
    }
    if (p.githubFrontend) {
      footerHtml += `<a href="${p.githubFrontend}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">Frontend Repo ↗</a>`;
    }
  } else {
    footerHtml += `<span class="private-notice">Private / Enterprise Repository — Code Confidential</span>`;
  }
  modalFooter.innerHTML = footerHtml;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});
