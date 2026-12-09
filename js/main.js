/**
 * =========================================================================
 * TOVASMP.NET — Main Interactive Controller
 * Vanilla ES6+ | Zero Dependencies | Graceful Error Handling
 * =========================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.TOVA_CONFIG || {
    server: {
      name: "TovaSMP",
      brandTitle: "TOVASMP.NET",
      ip: "tovasmp.net",
      bedrockPort: "19132",
      versionLabel: "1.21+ (Java & Bedrock)",
      platformLabel: "Java & PE (Bedrock)",
      statusApiUrl: "https://api.mcsrvstat.us/3/tovasmp.net",
      refreshIntervalMs: 60000
    },
    links: {
      store: "https://store.tovasmp.net",
      discord: "https://discord.gg/tovasmp",
      discordServerId: "",
      tiktok: "",
      youtube: ""
    },
    smpShowcase: { features: [] },
    rules: [],
    faqs: []
  };

  /* ==================== ICON LIBRARY (INLINE SVG) ==================== */
  const FEATURE_ICONS = {
    flame:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    gavel:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/></svg>',
    coins:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>',
    devices:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="10" rx="2"/><path d="M6 18h6"/><path d="M9 14v4"/><rect x="16" y="8" width="6" height="12" rx="1.5"/><path d="M19 17h.01"/></svg>',
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>'
  };

  /* ==================== HELPERS ==================== */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(num) {
    if (typeof num !== "number" || !Number.isFinite(num)) return "0";
    return num.toLocaleString("vi-VN");
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetch(url, {
        method: "GET",
        cache: "no-store",
        signal: controller ? controller.signal : undefined
      });
      if (!response.ok) return null;
      return await response.json();
    } catch (_) {
      return null;
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  /* ==================== APPLY CONFIG TO DOM ==================== */
  function applyConfig() {
    const { server, links, smpShowcase, rules, faqs } = CONFIG;

    // Bind text fields
    const textMap = {
      "server-ip": server.ip,
      "bedrock-port": server.bedrockPort,
      "brand-title": server.brandTitle,
      "brand-name": server.name.toUpperCase(),
      "version-label": server.versionLabel,
      "platform-label": server.platformLabel
    };

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (key && Object.prototype.hasOwnProperty.call(textMap, key) && textMap[key]) {
        el.textContent = textMap[key];
      }
    });

    // Update Bedrock quick-launch deep link
    const quickLaunch = document.getElementById("bedrockQuickLaunch");
    if (quickLaunch) {
      quickLaunch.setAttribute(
        "href",
        `minecraft://?addExternalServer=${encodeURIComponent(server.name)}|${server.ip}:${server.bedrockPort}`
      );
    }

    // Populate SMP Showcase copy & 6 features
    if (smpShowcase) {
      const badgeEl = document.getElementById("smpBadge");
      const titleEl = document.getElementById("smpTitle");
      const subEl = document.getElementById("smpSubtitle");
      const descEl = document.getElementById("smpDescription");
      const gridEl = document.getElementById("smpFeatureGrid");

      if (badgeEl && smpShowcase.badge) badgeEl.textContent = smpShowcase.badge;
      if (titleEl && smpShowcase.title) titleEl.textContent = smpShowcase.title;
      if (subEl && smpShowcase.subtitle) subEl.textContent = smpShowcase.subtitle;
      if (descEl && smpShowcase.description) descEl.textContent = smpShowcase.description;

      if (gridEl && Array.isArray(smpShowcase.features) && smpShowcase.features.length > 0) {
        gridEl.innerHTML = smpShowcase.features
          .map((item) => {
            const iconMarkup = FEATURE_ICONS[item.icon] || FEATURE_ICONS.sparkles;
            return `
              <article class="feature-card">
                <div class="feature-card__icon" aria-hidden="true">${iconMarkup}</div>
                <div>
                  <h4 class="feature-card__title">${escapeHtml(item.title)}</h4>
                  <p class="feature-card__desc">${escapeHtml(item.description)}</p>
                </div>
              </article>
            `;
          })
          .join("");
      }
    }

    // Populate Rules list
    const rulesList = document.getElementById("rulesList");
    if (rulesList && Array.isArray(rules) && rules.length > 0) {
      rulesList.innerHTML = rules
        .map(
          (rule, index) => `
            <article class="rule-card">
              <span class="rule-card__code">${escapeHtml(rule.code || String(index + 1).padStart(2, "0"))}</span>
              <div>
                <h4 class="rule-card__title">${escapeHtml(rule.title)}</h4>
                <p class="rule-card__desc">${escapeHtml(rule.description)}</p>
              </div>
            </article>
          `
        )
        .join("");
    }

    // Populate FAQ Accordion
    const faqList = document.getElementById("faqList");
    if (faqList && Array.isArray(faqs) && faqs.length > 0) {
      faqList.innerHTML = faqs
        .map((faq, idx) => {
          const isOpen = idx === 0;
          const panelId = `faq-panel-${idx}`;
          const triggerId = `faq-trigger-${idx}`;
          return `
            <article class="faq-item${isOpen ? " is-open" : ""}">
              <button
                type="button"
                class="faq-item__trigger"
                id="${triggerId}"
                aria-expanded="${isOpen ? "true" : "false"}"
                aria-controls="${panelId}"
                data-faq-trigger
              >
                <span>${escapeHtml(faq.question)}</span>
                <span class="faq-item__chevron" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
              <div class="faq-item__panel" id="${panelId}" role="region" aria-labelledby="${triggerId}">
                <div class="faq-item__body-wrap">
                  <div class="faq-item__body">${faq.answer}</div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    // Bind configurable links & always open external links in a new tab
    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const key = el.getAttribute("data-bind-href");
      const href = key && links ? links[key] : "";
      if (href && href.trim() !== "") {
        el.setAttribute("href", href.trim());
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("hidden");
      } else if (el.hasAttribute("data-social")) {
        el.setAttribute("hidden", "");
      }
    });
  }

  /* ==================== TOAST NOTIFICATION ==================== */
  function showToast(title, message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    // Limit stacked toasts cleanly
    while (container.children.length >= 3) {
      container.removeChild(container.firstElementChild);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `
      <span class="toast__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </span>
      <div class="toast__content">
        <div class="toast__title">${escapeHtml(title)}</div>
        <div class="toast__msg">${escapeHtml(message)}</div>
      </div>
      <span class="toast__bar" aria-hidden="true"></span>
    `;

    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 2800);
  }

  /* ==================== CLIPBOARD COPY ==================== */
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fall through to legacy method
      }
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      textarea.style.pointerEvents = "none";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return Boolean(copied);
    } catch (_) {
      return false;
    }
  }

  function initCopyButtons() {
    document.addEventListener("click", async (event) => {
      const ipBtn = event.target.closest("[data-copy-ip]");
      if (ipBtn) {
        const ip = CONFIG.server.ip;
        const ok = await copyToClipboard(ip);
        if (ok) {
          showToast("Đã sao chép địa chỉ IP!", `Dán ${ip} vào Minecraft để vào chơi ngay.`);
        } else {
          showToast("Địa chỉ máy chủ", `Nhập thủ công: ${ip}`);
        }
        closeMobileDrawer();
        return;
      }

      const portBtn = event.target.closest("[data-copy-port]");
      if (portBtn) {
        const port = CONFIG.server.bedrockPort;
        const ok = await copyToClipboard(port);
        if (ok) {
          showToast("Đã sao chép Cổng (Port)!", `Port PE / Bedrock: ${port}`);
        } else {
          showToast("Cổng PE / Bedrock", `Nhập thủ công Port: ${port}`);
        }
      }
    });
  }

  /* ==================== SERVER STATUS (REAL-TIME MULTI-SOURCE) ==================== */
  function updateServerStatusUI(state, onlineCount, maxCount) {
    const dots = document.querySelectorAll("[data-server-dot]");
    const pillText = document.querySelector("[data-server-pill-text]");
    const playersFull = document.querySelector("[data-server-players]");
    const playersShort = document.querySelector("[data-server-players-short]");
    const statusLabel = document.querySelector("[data-server-status-label]");
    const smpBadge = document.getElementById("smpStatusBadge");

    dots.forEach((dot) => {
      dot.classList.remove("is-offline", "is-checking");
      if (state === "offline") dot.classList.add("is-offline");
      if (state === "checking") dot.classList.add("is-checking");
    });

    if (smpBadge) {
      smpBadge.classList.toggle("is-offline", state === "offline");
    }

    if (state === "online") {
      const onlineStr = formatNumber(onlineCount);
      const maxStr = formatNumber(maxCount);
      if (pillText) pillText.textContent = `${onlineStr} NGƯỜI ĐANG ONLINE`;
      if (playersFull) playersFull.textContent = `${onlineStr} / ${maxStr} người chơi đang online`;
      if (playersShort) playersShort.textContent = `${onlineStr} / ${maxStr} người chơi`;
      if (statusLabel) statusLabel.textContent = "ONLINE";
    } else if (state === "offline") {
      if (pillText) pillText.textContent = "MÁY CHỦ ĐANG BẢO TRÌ";
      if (playersFull) playersFull.textContent = "Máy chủ tạm ngoại tuyến";
      if (playersShort) playersShort.textContent = "Đang bảo trì";
      if (statusLabel) statusLabel.textContent = "OFFLINE";
    } else if (state === "checking") {
      if (pillText) pillText.textContent = "ĐANG KIỂM TRA TRẠNG THÁI...";
      if (playersFull) playersFull.textContent = "Đang tải số người chơi...";
      if (playersShort) playersShort.textContent = "Đang tải...";
      if (statusLabel) statusLabel.textContent = "ONLINE";
    } else {
      // Fallback when API unreachable (no console error, clean UI)
      if (pillText) pillText.textContent = "MÁY CHỦ SINH TỒN 24/7";
      if (playersFull) playersFull.textContent = "Bấm để sao chép IP kết nối";
      if (playersShort) playersShort.textContent = "Sẵn sàng kết nối";
      if (statusLabel) statusLabel.textContent = "ONLINE";
    }
  }

  function parseMinetools(data) {
    if (!data || data.error || !data.players || typeof data.players.online !== "number") {
      return null;
    }
    return {
      online: true,
      count: Math.max(0, data.players.online),
      max: typeof data.players.max === "number" && data.players.max > 0 ? data.players.max : 500
    };
  }

  function parseMcsrvstat(data) {
    if (!data || typeof data.online !== "boolean") return null;
    if (!data.online) return { online: false, count: 0, max: 500 };
    const count = data.players && typeof data.players.online === "number" ? Math.max(0, data.players.online) : 0;
    const max = data.players && typeof data.players.max === "number" && data.players.max > 0 ? data.players.max : 500;
    return { online: true, count, max };
  }

  function parseMcapi(data) {
    if (!data || typeof data.online !== "boolean") return null;
    if (!data.online) return { online: false, count: 0, max: 500 };
    const count = data.players && typeof data.players.now === "number" ? Math.max(0, data.players.now) : 0;
    const max = data.players && typeof data.players.max === "number" && data.players.max > 0 ? data.players.max : 500;
    return { online: true, count, max };
  }

  async function fetchServerStatus() {
    const ip = encodeURIComponent(CONFIG.server.ip);
    const port = encodeURIComponent(CONFIG.server.bedrockPort || "19132");

    const realtimeUrl = CONFIG.server.realtimeApiUrl || `https://api.minetools.eu/ping/${ip}`;
    const mcsrvJavaUrl = CONFIG.server.statusApiUrl || `https://api.mcsrvstat.us/3/${ip}`;
    const mcsrvBedrockUrl = CONFIG.server.bedrockApiUrl || `https://api.mcsrvstat.us/bedrock/3/${ip}:${port}`;
    const backupUrl = CONFIG.server.backupApiUrl || `https://mcapi.us/server/status?ip=${ip}`;

    // Query real-time 10s endpoint & mcsrvstat Java endpoint in parallel
    const [realtimeRaw, javaRaw] = await Promise.all([
      fetchJsonWithTimeout(realtimeUrl, 6000),
      fetchJsonWithTimeout(mcsrvJavaUrl, 7000)
    ]);

    const realtime = parseMinetools(realtimeRaw);
    const javaStat = parseMcsrvstat(javaRaw);

    // Prefer 10-second real-time source when online (avoiding 5-minute stale cache)
    if (realtime && realtime.online) {
      // Guard against transient 0 if secondary confirms active players
      if (realtime.count === 0 && javaStat && javaStat.online && javaStat.count > 0) {
        updateServerStatusUI("online", javaStat.count, javaStat.max);
      } else {
        updateServerStatusUI("online", realtime.count, realtime.max);
      }
      return;
    }

    if (javaStat && javaStat.online) {
      updateServerStatusUI("online", javaStat.count, javaStat.max);
      return;
    }

    // Fallback: check Bedrock PE (port 19132) & backup Java API
    const [bedrockRaw, backupRaw] = await Promise.all([
      fetchJsonWithTimeout(mcsrvBedrockUrl, 6000),
      fetchJsonWithTimeout(backupUrl, 6000)
    ]);

    const bedrockStat = parseMcsrvstat(bedrockRaw);
    const backupStat = parseMcapi(backupRaw);

    if (backupStat && backupStat.online) {
      updateServerStatusUI("online", backupStat.count, backupStat.max);
      return;
    }

    if (bedrockStat && bedrockStat.online) {
      updateServerStatusUI("online", bedrockStat.count, bedrockStat.max);
      return;
    }

    // Confirm offline only if at least one API explicitly returned online: false
    if ((javaStat && !javaStat.online) || (backupStat && !backupStat.online)) {
      updateServerStatusUI("offline", 0, 0);
      return;
    }

    updateServerStatusUI("fallback", 0, 0);
  }

  /* ==================== OPTIONAL DISCORD WIDGET ==================== */
  async function fetchDiscordStatus() {
    const guildId = CONFIG.links && CONFIG.links.discordServerId
      ? String(CONFIG.links.discordServerId).trim()
      : "";
    if (!guildId) return;

    const statusEl = document.getElementById("discordStatusText");
    if (!statusEl) return;

    const data = await fetchJsonWithTimeout(
      `https://discord.com/api/guilds/${encodeURIComponent(guildId)}/widget.json`,
      6000
    );

    if (data && typeof data.presence_count === "number") {
      statusEl.textContent = `${formatNumber(data.presence_count)} thành viên đang online`;
    }
  }

  /* ==================== JAVA vs PE/BEDROCK TABS ==================== */
  function initPlatformTabs() {
    const tabs = Array.from(document.querySelectorAll("[data-tab-target]"));
    const panels = Array.from(document.querySelectorAll("[data-tab-panel]"));
    if (!tabs.length || !panels.length) return;

    function activateTab(targetKey) {
      tabs.forEach((tab) => {
        const isMatch = tab.getAttribute("data-tab-target") === targetKey;
        tab.classList.toggle("is-active", isMatch);
        tab.setAttribute("aria-selected", isMatch ? "true" : "false");
        tab.setAttribute("tabindex", isMatch ? "0" : "-1");
      });

      panels.forEach((panel) => {
        const isMatch = panel.getAttribute("data-tab-panel") === targetKey;
        panel.classList.toggle("is-active", isMatch);
        if (isMatch) {
          panel.removeAttribute("hidden");
          panel.querySelectorAll(".step-card").forEach((card, idx) => {
            triggerRevealAnimation(card, idx * 75);
          });
        } else {
          panel.setAttribute("hidden", "");
        }
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        activateTab(tab.getAttribute("data-tab-target"));
      });

      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const nextTab = tabs[(index + dir + tabs.length) % tabs.length];
        activateTab(nextTab.getAttribute("data-tab-target"));
        nextTab.focus();
      });
    });
  }

  /* ==================== FAQ ACCORDION ==================== */
  function initFaqAccordion() {
    const faqList = document.getElementById("faqList");
    if (!faqList) return;

    faqList.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-faq-trigger]");
      if (!trigger) return;

      const currentItem = trigger.closest(".faq-item");
      if (!currentItem) return;

      const wasOpen = currentItem.classList.contains("is-open");

      // Close sibling items for clean reading rhythm
      faqList.querySelectorAll(".faq-item.is-open").forEach((item) => {
        item.classList.remove("is-open");
        const btn = item.querySelector("[data-faq-trigger]");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        currentItem.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ==================== STICKY NAVBAR & MOBILE MENU ==================== */
  let closeMobileDrawer = function () {};

  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const toggleBtn = document.getElementById("menuToggle");
    const drawer = document.getElementById("mobileDrawer");

    closeMobileDrawer = function () {
      if (!toggleBtn || !drawer) return;
      toggleBtn.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    };

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", () => {
        const willOpen = !drawer.classList.contains("is-open");
        toggleBtn.classList.toggle("is-open", willOpen);
        toggleBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        drawer.classList.toggle("is-open", willOpen);
        drawer.setAttribute("aria-hidden", willOpen ? "false" : "true");
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => closeMobileDrawer());
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMobileDrawer();
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 860) closeMobileDrawer();
      });
    }

    // Sticky scroll elevation + active nav scroll-spy
    const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute("data-nav-link");
        return { id, link, el: document.getElementById(id) };
      })
      .filter((item) => item.el);

    function onScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollY > 18);
      }

      let activeId = "trang-chu";
      const probe = scrollY + 180;
      for (const sec of sections) {
        if (sec.el.offsetTop <= probe) {
          activeId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("data-nav-link") === activeId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ==================== LIGHTWEIGHT GOLD-ORANGE EMBER PARTICLES ==================== */
  function initEmberCanvas() {
    const canvas = document.getElementById("emberCanvas");
    if (!canvas) return;

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = [
      "rgba(245, 158, 11, ",
      "rgba(255, 136, 0, ",
      "rgba(234, 88, 12, ",
      "rgba(217, 119, 6, "
    ];

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let isVisible = true;

    function createParticle(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 12 + Math.random() * 40,
        size: 1.4 + Math.random() * 2.8,
        speedY: 0.25 + Math.random() * 0.65,
        driftX: (Math.random() - 0.5) * 0.35,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.012 + Math.random() * 0.02,
        alpha: 0.25 + Math.random() * 0.6,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    }

    function resize() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width <= 680 ? 18 : 34;
      particles = [];
      for (let i = 0; i < targetCount; i += 1) {
        particles.push(createParticle(true));
      }
    }

    function tick() {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.wobblePhase += p.wobbleSpeed;
        p.y -= p.speedY;
        p.x += p.driftX + Math.sin(p.wobblePhase) * 0.28;

        const fadeRatio = Math.min(1, Math.max(0, p.y / (height * 0.35)));
        const opacity = (p.alpha * fadeRatio).toFixed(3);

        ctx.fillStyle = `${p.color}${opacity})`;
        // Subtle pixel-like square embers matching Minecraft aesthetic
        ctx.fillRect(p.x, p.y, p.size, p.size);

        if (p.y < -12 || p.x < -20 || p.x > width + 20) {
          particles[i] = createParticle(false);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (!rafId && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    resize();
    start();

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 180);
    });

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) start();
    });

    if ("IntersectionObserver" in window && canvas.parentElement) {
      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) start();
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas.parentElement);
    }
  }

  /* ==================== SCROLL REVEAL (FADE UP) ==================== */
  function triggerRevealAnimation(el, delayMs) {
    if (!el) return;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      el.classList.remove("reveal-init", "reveal-in");
      return;
    }

    const delay = Math.max(0, Number(delayMs) || 0);
    el.style.setProperty("--reveal-delay", `${delay}ms`);
    el.classList.remove("reveal-init", "reveal-in");
    // Force reflow so re-triggered tab card animations run cleanly
    void el.offsetWidth;
    el.classList.add("reveal-in");

    let cleaned = false;
    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      el.classList.remove("reveal-in");
      el.style.removeProperty("--reveal-delay");
    }

    el.addEventListener("animationend", cleanup, { once: true });
    window.setTimeout(cleanup, delay + 820);
  }

  function initScrollReveal() {
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    // Group definitions: [selector, staggerMs]
    const revealGroups = [
      [".portal-card", 85],
      [".section-head", 0],
      [".smp-banner", 0],
      [".smp-details__intro", 80],
      [".feature-card", 65],
      [".join-panel", 0],
      ["#panel-java .step-card", 90],
      [".col-header", 0],
      [".rule-card", 70],
      [".rules-notice", 120],
      [".faq-item", 65],
      [".footer__top > div", 85]
    ];

    const targets = [];
    const seen = new Set();

    revealGroups.forEach(([selector, staggerMs]) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        if (seen.has(el) || el.closest("[hidden]")) return;
        seen.add(el);
        const delay = Math.min(idx * staggerMs, 360);
        el.dataset.revealDelay = String(delay);
        el.classList.add("reveal-init");
        targets.push(el);
      });
    });

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);
          triggerRevealAnimation(el, Number(el.dataset.revealDelay) || 0);
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    initNavigation();
    initCopyButtons();
    initPlatformTabs();
    initFaqAccordion();
    initScrollReveal();
    initEmberCanvas();

    // Fetch live status cleanly
    updateServerStatusUI("checking", 0, 0);
    fetchServerStatus();
    fetchDiscordStatus();

    const intervalMs = Number(CONFIG.server.refreshIntervalMs) || 60000;
    if (intervalMs >= 15000) {
      window.setInterval(() => {
        if (!document.hidden) fetchServerStatus();
      }, intervalMs);
    }
  });
})();
