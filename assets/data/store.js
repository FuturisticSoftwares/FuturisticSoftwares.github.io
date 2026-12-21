/* ============================================================================
 * FuturisticSoftwares — Official Storefronts & Digital Catalog
 * Owner: Cabin Castle | Developer: Team White Hat x PinoyUnknown
 * ============================================================================ */

(function initStoreCatalog(global) {
  'use strict';

  const STORE_DATA = {
    storefronts: [
      {
        id: 'chrome-store-hub',
        badge: 'OFFICIAL CHANNEL 01',
        name: 'Chrome Web Store',
        subtitle: 'Browser Themes & Manifest V3 Extensions',
        status: 'VERIFIED STOREFRONT',
        description:
          'Install official FuturisticSoftwares browser themes, high-contrast HUD skins, and privacy-first developer utilities directly through Google Chrome Web Store.',
        url: 'https://chromewebstore.google.com/',
        ctaLabel: 'Open Chrome Web Store',
        category: 'extensions'
      },
      {
        id: 'github-releases-hub',
        badge: 'OFFICIAL CHANNEL 02',
        name: 'GitHub Releases & Open Tools',
        subtitle: 'Verified Binaries, Source Builds & Checksums',
        status: 'DIRECT REPOSITORY',
        description:
          'Access open-source builds, signed release archives, SHA-256 verification manifests, and community editions published directly by FuturisticSoftwares.',
        url: 'https://github.com/FuturisticSoftwares',
        ctaLabel: 'Browse GitHub Releases',
        category: 'software'
      },
      {
        id: 'gumroad-digital-hub',
        badge: 'OFFICIAL CHANNEL 03',
        name: 'Gumroad Digital Store',
        subtitle: 'Pro Software Editions, HUD Templates & Source Kits',
        status: 'DIGITAL CHECKOUT',
        description:
          'Purchase commercial licenses, holographic HUD UI component kits, desktop utility pro builds, and developer starter packs via encrypted third-party checkout (zero card data touches our site).',
        url: 'https://gumroad.com/',
        ctaLabel: 'Visit Gumroad Store',
        category: 'kits'
      },
      {
        id: 'payhip-licenses-hub',
        badge: 'OFFICIAL CHANNEL 04',
        name: 'Payhip Software Vault',
        subtitle: 'Instant Digital Downloads & Commercial Licenses',
        status: 'DIGITAL CHECKOUT',
        description:
          'Alternative verified digital distribution hub for standalone software bundles, UI theme packs, and developer documentation kits with instant receipt delivery.',
        url: 'https://payhip.com/',
        ctaLabel: 'Visit Payhip Store',
        category: 'kits'
      },
      {
        id: 'itch-labs-hub',
        badge: 'OFFICIAL CHANNEL 05',
        name: 'itch.io Creative & Tools Lab',
        subtitle: 'Interactive Prototypes, HUD Demos & Utilities',
        status: 'INDIE LAB CHANNEL',
        description:
          'Explore interactive sci-fi UI sandboxes, experimental developer tools, and portable desktop utilities released by Team White Hat x PinoyUnknown.',
        url: 'https://itch.io/',
        ctaLabel: 'Explore itch.io Lab',
        category: 'software'
      },
      {
        id: 'kofi-support-hub',
        badge: 'OFFICIAL CHANNEL 06',
        name: 'Ko-fi Developer Support',
        subtitle: 'Sponsor Open Security Research & Free Tools',
        status: 'COMMUNITY BACKING',
        description:
          'Support independent software craftsmanship, white-hat security tooling, and free educational releases maintained by Cabin Castle and Team White Hat x PinoyUnknown.',
        url: 'https://ko-fi.com/',
        ctaLabel: 'Support on Ko-fi',
        category: 'support'
      }
    ],

    products: [
      {
        id: 'cyberdeckos-pro',
        sku: 'FS-OS-111',
        name: 'CyberDeckOS PROFESSIONAL v1.1.1',
        category: 'software',
        categoryLabel: 'Operating System',
        tier: 'Open Source / Official ISO',
        priceLabel: 'v1.1.1 Live',
        delivery: 'Bootable BIOS + UEFI Hybrid ISO + SHA-256',
        summary:
          'Lightweight 4GB-RAM optimized cyber-security & OSINT operating system featuring custom BIOS/UEFI HUD boot menus, Obsidian-Glass Conky HUD, 38 locked CyberDeck-HUD icons, animated CyberDeck-Cursor, 6 4K themes, bundled CyberWorld 3D, and 1-Click Universal GitHub Updater.',
        features: [
          'Zero-bloat 1.52 GiB zstd hybrid BIOS + UEFI bootable image',
          'Includes CyberBrowser v2.0, CyberWorld 3D, VirtualDisplay & CyberKeyboard',
          'Pre-configured OSINT, SecOps, VPN, Dev & Local Agentic AI toolkit',
          '1-Click Update CyberDeck syncs all built-in tools live from GitHub'
        ],
        storeUrl: 'https://github.com/FuturisticSoftwares/CyberDeckOS',
        storeName: 'CyberDeckOS GitHub'
      },
      {
        id: 'cyberbrowser-v2',
        sku: 'FS-WEB-200',
        name: 'CyberBrowser v2.0.0',
        category: 'software',
        categoryLabel: 'Privacy Browser',
        tier: 'Standalone Linux & Windows',
        priceLabel: 'v2.0.0 Free',
        delivery: 'Standalone .deb + Portable .zip/.tar.gz',
        summary:
          'Bespoke PyQt6 QtWebEngine tactical privacy, OSINT & local Agentic AI browser with a vertical command rail, real-time tracker shield, RAM-only Ghost Tabs, User-Agent Cloak, SHOW-INFO passive inspector, WebRadio tuner & GitHub live UPDATE.',
        features: [
          'Original vertical command-rail HUD architecture (non-Chrome/Firefox UI)',
          '40+ tracker & fingerprint blocker + enforced DNT & Sec-GPC headers',
          'Built-in SHOW-INFO DNS/TLS/header inspector, WebRadio & Local Ollama AI',
          'One-click GitHub UPDATE trigger built directly into the toolbar'
        ],
        storeUrl: 'https://github.com/FuturisticSoftwares/CyberBrowser',
        storeName: 'CyberBrowser GitHub'
      },
      {
        id: 'virtualdisplay-cyberkeyboard',
        sku: 'FS-HUD-100',
        name: 'VirtualDisplay & CyberKeyboard Floating RGB',
        category: 'kits',
        categoryLabel: 'HUD UI Modules',
        tier: 'Open Source Standalone Modules',
        priceLabel: 'v1.0.0 Live',
        delivery: 'Modular HTML5/CSS3/JS Source + Strict CSP',
        summary:
          'Standalone FS-OS Virtual Screen Display desktop environment (Conky telemetry, looping video wallpaper uploader, display resolution switcher) paired with the draggable Mechanical Gaming RGB Floating Touch Keyboard.',
        features: [
          'VirtualDisplay: animated boot sequence, magnetic-snap windows & Conky HUD',
          'CyberKeyboard: 5 RGB wave themes + WebAudio mechanical switch click synth',
          'Strict CSP-compliant zero-inline-script architecture',
          'Available individually on FuturisticSoftwares GitHub repositories'
        ],
        storeUrl: 'https://github.com/FuturisticSoftwares/VirtualDisplay',
        storeName: 'VirtualDisplay GitHub'
      },
      {
        id: 'chrono-hud-kit',
        sku: 'FS-HUD-PRO',
        name: 'ChronoHUD Pro UI System',
        category: 'kits',
        categoryLabel: 'UI & Web Kits',
        tier: 'Commercial / Developer License',
        priceLabel: 'Pro Edition',
        delivery: 'Instant ZIP + Source CSS/JS + Docs',
        summary:
          'Complete holographic HUD component system with chamfered windows, multi-theme tokens (Dark + Light Lab), command palette engine, and zero-dependency responsive layouts.',
        features: [
          'Full HTML5 + CSS3 + ES6+ modular source files',
          '4 calibrated optical palettes + reduced-motion support',
          'Strict CSP & static hosting deployment configs included',
          'Lifetime free minor updates within v3.x'
        ],
        storeUrl: 'https://gumroad.com/',
        storeName: 'Gumroad Store'
      },
      {
        id: 'aegis-suite',
        sku: 'FS-SEC-240',
        name: 'Aegis Security Audit Toolkit',
        category: 'software',
        categoryLabel: 'Security Software',
        tier: 'Community + Pro Ruleset',
        priceLabel: 'Open / Pro',
        delivery: 'Verified Release Package + SHA-256',
        summary:
          'Hardened web header, CSP, and static-site security verification toolkit built by Team White Hat x PinoyUnknown for engineers hardening production deployments.',
        features: [
          'Automated secret-leak & credential exposure checks',
          'Apache, Nginx, Cloudflare & Vercel hardening templates',
          'Zero telemetry — runs 100% locally on your machine',
          'Clear developer remediation checklist per finding'
        ],
        storeUrl: 'https://github.com/FuturisticSoftwares',
        storeName: 'GitHub Releases'
      },
      {
        id: 'spectrenet-pro',
        sku: 'FS-NET-190',
        name: 'SpectreNet Firewall & Tunnel Deck',
        category: 'software',
        categoryLabel: 'Desktop Software',
        tier: 'Standard / Operator Build',
        priceLabel: 'Desktop Edition',
        delivery: 'Signed Build + Configuration Guide',
        summary:
          'Operator-focused desktop GUI for managing hardened VPN profiles, kill-switch iptables templates, and real-time connection integrity checks.',
        features: [
          'Strict DNS & egress leak prevention rule presets',
          'Clean HUD telemetry dashboard',
          'Offline configuration with zero account lock-in',
          'Step-by-step Linux/Desktop deployment guide'
        ],
        storeUrl: 'https://payhip.com/',
        storeName: 'Payhip Vault'
      },
      {
        id: 'prism-themes-pack',
        sku: 'FS-EXT-210',
        name: 'PrismChrome Theme Collection',
        category: 'extensions',
        categoryLabel: 'Browser Themes',
        tier: 'Free & Supporter Packs',
        priceLabel: 'Chrome Store',
        delivery: '1-Click Chrome Web Store Install',
        summary:
          'High-precision futuristic browser themes designed for engineers who spend 10+ hours in dev tools — crisp contrast, zero visual fatigue, zero tracking permissions.',
        features: [
          'Cryo Cyan, Clean Titanium Light & White-Hat Emerald editions',
          'Manifest V3 zero-permission architecture',
          'Crisp tab contrast tuned for ultrawide & laptop screens',
          'Direct updates via Chrome Web Store'
        ],
        storeUrl: 'https://chromewebstore.google.com/',
        storeName: 'Chrome Web Store'
      },
      {
        id: 'mailforge-qa',
        sku: 'FS-QA-180',
        name: 'MailForge App-Testing Suite',
        category: 'software',
        categoryLabel: 'Developer Tools',
        tier: 'Developer Utility',
        priceLabel: 'Toolkit Edition',
        delivery: 'Desktop + Web Package',
        summary:
          'Streamlined QA automation software for testing signup flows, isolated inbox verification, and repeatable staging validation without polluting personal accounts.',
        features: [
          'Fast local workflow runner for QA & indie developers',
          'Zero retained credentials or third-party trackers',
          'Exportable test verification logs',
          'Includes full setup and safety documentation'
        ],
        storeUrl: 'https://itch.io/',
        storeName: 'itch.io Lab'
      },
      {
        id: 'custom-engineering-commission',
        sku: 'FS-CUSTOM-01',
        name: 'Custom Software & Security Architecture',
        category: 'support',
        categoryLabel: 'Engineering Services',
        tier: 'Direct Engagement',
        priceLabel: 'Custom Quote',
        delivery: 'Scoped Blueprint + Full Source Handover',
        summary:
          'Commission FuturisticSoftwares (Team White Hat x PinoyUnknown) to design custom futuristic HUD interfaces, hardened deployments, or security-first web applications.',
        features: [
          'Bespoke holographic HUD & high-speed architecture',
          'Security-first review (CSP, zero-leak, server headers)',
          'Full documentation, backups & hosting transfer bundle',
          'Direct communication with Owner Cabin Castle'
        ],
        storeUrl: 'contact.html',
        storeName: 'Open Inquiry Portal',
        isInternal: true
      }
    ]
  };

  global.FS_STORE = STORE_DATA;
})(window);
