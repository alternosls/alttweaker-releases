(() => {
  const I18N = {
    ru: {
      "nav.catalog": "Каталог",
      "nav.trust": "Прозрачность и откат",
      "nav.faq": "FAQ",
      "nav.releases": "Релизы",
      "hero.eyebrow": "Windows 10 / 11 x64 · Без телеметрии · Подпись Ed25519",
      "hero.title": "Системная настройка Windows с полным откатом и проверкой каждого изменения",
      "hero.lead": "Изучите каждый твик до запуска: точные ключи реестра, службы, задачи планировщика, границы Free/Full, HMAC-снимки состояния v2 и журнал изменений «Было → Стало» в формате JSONL.",
      "hero.download": "Скачать последний релиз (GitHub)",
      "hero.browse": "Открыть каталог твиков",
      "hero.copy": "Копировать",
      "hero.copied": "Скопировано",
      "stats.tweaks": "Проверенных твиков",
      "stats.free": "Доступно в Free",
      "stats.repairs": "Карточек исправлений",
      "stats.steps": "Шагов восстановления",
      "catalog.title": "Публичный каталог действий",
      "catalog.subtitle": "Автоматически сгенерировано из сборки AltTweaker. Поиск работает по ID, описанию и путям реестра/служб.",
      "catalog.tabTweaks": "Твики",
      "catalog.tabRepairs": "Исправления",
      "catalog.searchLabel": "Поиск",
      "catalog.searchPlaceholder": "Поиск по названию, ID, ключу реестра или службе…",
      "filter.allCategories": "Все категории",
      "filter.allRisks": "Все уровни риска",
      "filter.allTiers": "Free + Full",
      "filter.reset": "Сбросить фильтры",
      "catalog.showing": (n, total) => `Показано ${n} из ${total}`,
      "catalog.targets": "Затрагиваемые ресурсы (Paths):",
      "catalog.rollback": "Заводской откат по умолчанию:",
      "catalog.steps": "Шаги восстановления:",
      "trust.title": "Архитектура прозрачности и отката",
      "trust.snapTitle": "Снимки состояния v2 и 3-сторонний откат",
      "trust.snapBody": "При первом изменении ресурса сохраняется базовый снимок (baseline) в защищённой папке ProgramData с подписью HMAC-SHA256. Поддерживаются 8 типов ресурсов (реестр, службы, задачи планировщика, питание, BCD, сеть, AppX, митигации), портативный экспорт .altsnap.json и аварийно-устойчивый откат с обнаружением внешних конфликтов.",
      "trust.logTitle": "Журнал «Было → Стало» (JSONL)",
      "trust.logBody": "Каждое применение, откат, восстановление снимка и ремонт записываются в %APPDATA%\\AltTweaker\\logs\\changes-YYYYMM.jsonl со схемой v1, точными значениями до и после, временем выполнения и автоматическим скрытием IP/MAC.",
      "trust.updateTitle": "Криптографическая проверка обновлений",
      "trust.updateBody": "Манифест version.json подписан ключом Ed25519 (version.json.sig). Встроенный обновлятор проверяет подпись и SHA-256 собранного EXE перед установкой, не доверяя неподписанным ответам сети.",
      "trust.privacyTitle": "Нулевая телеметрия и очищенный ZIP",
      "trust.privacyBody": "Приложение не собирает аналитику и не отправляет данные о системе. Для обращения в поддержку встроена кнопка сбора диагностического ZIP-архива, который вырезает имя пользователя, пути профиля, IP/MAC, JWT и ключи лицензии.",
      "faq.title": "Частые вопросы",
      "faq.q1": "Почему SmartScreen или антивирус может показать предупреждение?",
      "faq.a1": "AltTweaker распространяется как защищённый закрытый бинарник без коммерческого EV/OV-сертификата Authenticode. Всегда сверяйте SHA-256 файла с официальным GitHub Release и подписанным version.json в репозитории alternosls/alttweaker-releases.",
      "faq.q2": "Совместим ли AltTweaker с FACEIT AC, Riot Vanguard и Easy Anti-Cheat?",
      "faq.a2": "Твики Safe и Moderate не внедряются в игры. Для Vanguard и FACEIT на Windows 11 не отключайте системную защиту категории Dangerous (VBS/HVCI, DEP, ASLR, брандмауэр), так как античиты требуют включённую изоляцию ядра.",
      "faq.q3": "Как обновиться с версии 1.3.21?",
      "faq.a3": "В 1.3.21 была ошибка WPF при установке обновления (исправлена в 1.3.22+). Закройте приложение, скачайте свежий AltTweaker.exe из GitHub Releases и замените старый файл — настройки, лицензия и бэкапы сохранятся автоматически."
    },
    en: {
      "nav.catalog": "Catalog",
      "nav.trust": "Transparency & Rollback",
      "nav.faq": "FAQ",
      "nav.releases": "Releases",
      "hero.eyebrow": "Windows 10 / 11 x64 · Zero Telemetry · Ed25519 Signed Updates",
      "hero.title": "Windows system tuning with full rollback and verifiable change logs",
      "hero.lead": "Inspect every tweak before running: exact registry keys, services, scheduled tasks, Free/Full boundaries, HMAC-signed snapshots v2, and Before → After JSONL change logs.",
      "hero.download": "Download Latest Release (GitHub)",
      "hero.browse": "Browse Tweak Catalog",
      "hero.copy": "Copy",
      "hero.copied": "Copied",
      "stats.tweaks": "Verified tweaks",
      "stats.free": "Included in Free",
      "stats.repairs": "Repair symptom cards",
      "stats.steps": "Atomic repair steps",
      "catalog.title": "Public Action Catalog",
      "catalog.subtitle": "Auto-generated directly from the AltTweaker build. Search by ID, description, registry path, or service name.",
      "catalog.tabTweaks": "Tweaks",
      "catalog.tabRepairs": "Repairs",
      "catalog.searchLabel": "Search",
      "catalog.searchPlaceholder": "Search by title, ID, registry key, or service…",
      "filter.allCategories": "All categories",
      "filter.allRisks": "All risk levels",
      "filter.allTiers": "Free + Full",
      "filter.reset": "Reset filters",
      "catalog.showing": (n, total) => `Showing ${n} of ${total}`,
      "catalog.targets": "Modified targets (Paths):",
      "catalog.rollback": "Factory rollback fallbacks:",
      "catalog.steps": "Repair steps:",
      "trust.title": "Transparency & Rollback Architecture",
      "trust.snapTitle": "Snapshots v2 & 3-Way Rollback",
      "trust.snapBody": "The first modification captures an HMAC-SHA256-signed baseline in protected ProgramData storage across 8 resource types (registry, services, tasks, power, BCD, NIC, AppX, mitigations), with portable .altsnap.json export and conflict-aware LIFO restore.",
      "trust.logTitle": "Before → After JSONL Change Journal",
      "trust.logBody": "Every tweak, revert, snapshot restore, and repair writes a structured schemaVersion 1 JSONL entry to %APPDATA%\\AltTweaker\\logs\\changes-YYYYMM.jsonl with exact before/after values and automatic IP/MAC redaction.",
      "trust.updateTitle": "Cryptographic Update Verification",
      "trust.updateBody": "version.json is signed with Ed25519 (version.json.sig). The built-in updater verifies both the manifest signature and final EXE SHA-256 before applying any update.",
      "trust.privacyTitle": "Zero Telemetry & Scrubbed Diagnostic ZIP",
      "trust.privacyBody": "No usage analytics or hardware telemetry are sent. Built-in diagnostic ZIP export strips usernames, user profile paths, IP/MAC addresses, JWTs, and license keys automatically.",
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Why might SmartScreen or antivirus warn about AltTweaker.exe?",
      "faq.a1": "AltTweaker is distributed as a protected commercial binary without an EV/OV Authenticode certificate. Always verify SHA-256 against the official GitHub Release and signed version.json in alternosls/alttweaker-releases.",
      "faq.q2": "Is AltTweaker compatible with FACEIT AC, Riot Vanguard, and EAC?",
      "faq.a2": "Safe and Moderate tweaks never inject into game processes. For Riot Vanguard and FACEIT on Windows 11, avoid Dangerous system-protection tweaks (VBS/HVCI, DEP, ASLR, Firewall) required by kernel anti-cheats.",
      "faq.q3": "How do I update from version 1.3.21?",
      "faq.a3": "Version 1.3.21 had a WPF updater bug fixed in 1.3.22+. Close the app, download the latest AltTweaker.exe from GitHub Releases, and replace the file — settings, license, and backups remain intact."
    }
  };

  const ALLOWED_LANGS = new Set(["ru", "en"]);
  const ALLOWED_THEMES = new Set(["dark", "light"]);
  const ALLOWED_RISKS = new Set(["safe", "moderate", "dangerous"]);

  const storedLang = localStorage.getItem("altt-lang");
  let lang = ALLOWED_LANGS.has(storedLang) ? storedLang : "ru";
  const storedTheme = localStorage.getItem("altt-theme");
  let theme = ALLOWED_THEMES.has(storedTheme)
    ? storedTheme
    : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  let activeTab = "tweaks";
  let data = null;

  const $ = (id) => document.getElementById(id);

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    $("theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
    localStorage.setItem("altt-theme", theme);
  }

  function applyLanguage() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    $("lang-toggle").textContent = lang === "ru" ? "EN" : "RU";
    localStorage.setItem("altt-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (typeof val === "string") el.textContent = val;
    });
    $("search-input").placeholder = dict["catalog.searchPlaceholder"];
    populateCategories();
    renderCatalog();
  }

  function populateCategories() {
    const sel = $("category-filter");
    const prev = sel.value || "all";
    sel.textContent = "";
    const optAll = document.createElement("option");
    optAll.value = "all";
    optAll.textContent = I18N[lang]["filter.allCategories"];
    sel.appendChild(optAll);
    if (!data) return;

    if (activeTab === "tweaks") {
      for (const c of data.categories) {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = `${lang === "en" ? c.en : c.ru} (${c.count})`;
        sel.appendChild(opt);
      }
    } else {
      for (const r of data.repairs) {
        const opt = document.createElement("option");
        opt.value = r.category;
        opt.textContent = `${r.category} (${r.cards.length})`;
        sel.appendChild(opt);
      }
    }
    sel.value = Array.from(sel.options).some((o) => o.value === prev) ? prev : "all";
  }

  function makeBadge(text, cls) {
    const span = document.createElement("span");
    span.className = `badge ${cls}`;
    span.textContent = text;
    return span;
  }

  function renderCatalog() {
    const list = $("catalog-list");
    list.textContent = "";
    if (!data) return;

    const q = $("search-input").value.trim().toLowerCase();
    const cat = $("category-filter").value;
    const risk = $("risk-filter").value;
    const tier = $("tier-filter").value;

    const isTweaks = activeTab === "tweaks";
    $("risk-filter").classList.toggle("hidden", !isTweaks);
    $("tier-filter").classList.toggle("hidden", !isTweaks);

    if (isTweaks) {
      const matched = data.tweaks.filter((t) => {
        if (cat !== "all" && t.category !== cat) return false;
        if (risk !== "all" && t.risk !== risk) return false;
        if (tier !== "all" && t.tier !== tier) return false;
        if (!q) return true;
        const hay = [
          t.id, t.category, t.nameRu, t.nameEn, t.descRu, t.descEn,
          ...(t.paths || [])
        ].join(" ").toLowerCase();
        return hay.includes(q);
      });

      $("results-count").textContent = I18N[lang]["catalog.showing"](matched.length, data.tweaks.length);

      for (const t of matched) {
        const details = document.createElement("details");
        details.className = "item-card";

        const summary = document.createElement("summary");
        const left = document.createElement("div");

        const titleRow = document.createElement("div");
        const idSpan = document.createElement("span");
        idSpan.className = "item-id";
        idSpan.textContent = t.id;
        const nameSpan = document.createElement("span");
        nameSpan.className = "item-title";
        nameSpan.textContent = lang === "en" ? t.nameEn : t.nameRu;
        titleRow.append(idSpan, nameSpan);

        const descP = document.createElement("p");
        descP.className = "item-desc";
        descP.textContent = lang === "en" ? t.descEn : t.descRu;
        left.append(titleRow, descP);

        const badges = document.createElement("div");
        badges.className = "badges";
        const riskSlug = ALLOWED_RISKS.has(String(t.risk || "").toLowerCase())
          ? String(t.risk).toLowerCase()
          : "safe";
        badges.append(
          makeBadge(t.risk, `badge-${riskSlug}`),
          makeBadge(t.tier, t.tier === "Free" ? "badge-free" : "badge-full")
        );
        if (t.flags && t.flags.includes("reboot")) badges.append(makeBadge(lang === "en" ? "Reboot" : "Перезагрузка", "badge-full"));
        if (t.flags && t.flags.includes("win11")) badges.append(makeBadge("Win 11+", "badge-full"));

        summary.append(left, badges);
        details.appendChild(summary);

        const body = document.createElement("div");
        body.className = "item-body";

        const full = lang === "en" ? t.fullEn : t.fullRu;
        if (full) {
          const fp = document.createElement("p");
          fp.className = "item-full";
          fp.textContent = full;
          body.appendChild(fp);
        }

        const warn = lang === "en" ? t.warningEn : t.warningRu;
        if (warn) {
          const wp = document.createElement("p");
          wp.className = "item-warn";
          wp.textContent = warn;
          body.appendChild(wp);
        }

        if (t.paths && t.paths.length > 0) {
          const h = document.createElement("strong");
          h.textContent = I18N[lang]["catalog.targets"];
          const ul = document.createElement("ul");
          ul.className = "paths-list";
          for (const p of t.paths) {
            const li = document.createElement("li");
            li.textContent = p;
            ul.appendChild(li);
          }
          body.append(h, ul);
        }

        if (t.rollbackDefaults && t.rollbackDefaults.length > 0) {
          const h = document.createElement("strong");
          h.style.display = "block";
          h.style.marginTop = "10px";
          h.textContent = I18N[lang]["catalog.rollback"];
          const ul = document.createElement("ul");
          ul.className = "paths-list";
          for (const r of t.rollbackDefaults) {
            const li = document.createElement("li");
            li.textContent = `${r.path} → ${r.valueName} = ${r.fallback}`;
            ul.appendChild(li);
          }
          body.append(h, ul);
        }

        details.appendChild(body);
        list.appendChild(details);
      }
    } else {
      const stepById = new Map();
      const allCards = [];
      for (const r of data.repairs) {
        for (const s of r.steps) stepById.set(s.id, s);
        for (const c of r.cards) allCards.push({ ...c, category: r.category });
      }

      const matched = allCards.filter((c) => {
        if (cat !== "all" && c.category !== cat) return false;
        if (!q) return true;
        const hay = [c.id, c.category, c.titleRu, c.titleEn, c.summaryRu, c.summaryEn, ...(c.stepIds || [])].join(" ").toLowerCase();
        return hay.includes(q);
      });

      $("results-count").textContent = I18N[lang]["catalog.showing"](matched.length, allCards.length);

      for (const c of matched) {
        const details = document.createElement("details");
        details.className = "item-card";

        const summary = document.createElement("summary");
        const left = document.createElement("div");

        const titleRow = document.createElement("div");
        const idSpan = document.createElement("span");
        idSpan.className = "item-id";
        idSpan.textContent = c.id;
        const nameSpan = document.createElement("span");
        nameSpan.className = "item-title";
        nameSpan.textContent = lang === "en" ? c.titleEn : c.titleRu;
        titleRow.append(idSpan, nameSpan);

        const descP = document.createElement("p");
        descP.className = "item-desc";
        descP.textContent = lang === "en" ? c.summaryEn : c.summaryRu;
        left.append(titleRow, descP);

        const badges = document.createElement("div");
        badges.className = "badges";
        badges.append(
          makeBadge(c.category, "badge-full"),
          makeBadge("Free", "badge-free")
        );

        summary.append(left, badges);
        details.appendChild(summary);

        const body = document.createElement("div");
        body.className = "item-body";
        const h = document.createElement("strong");
        h.textContent = I18N[lang]["catalog.steps"];
        const ul = document.createElement("ul");
        ul.className = "paths-list";
        for (const sid of c.stepIds || []) {
          const st = stepById.get(sid);
          const li = document.createElement("li");
          li.textContent = st
            ? `${st.id} — ${lang === "en" ? st.titleEn : st.titleRu} [${st.fixType} / rollback: ${st.rollbackType}]`
            : sid;
          ul.appendChild(li);
        }
        body.append(h, ul);
        details.appendChild(body);
        list.appendChild(details);
      }
    }
  }

  async function init() {
    applyTheme();
    applyLanguage();

    $("theme-toggle").addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      applyTheme();
    });
    $("lang-toggle").addEventListener("click", () => {
      lang = lang === "ru" ? "en" : "ru";
      applyLanguage();
    });
    $("copy-verify").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText($("verify-cmd").textContent);
        const btn = $("copy-verify");
        btn.textContent = I18N[lang]["hero.copied"];
        setTimeout(() => { btn.textContent = I18N[lang]["hero.copy"]; }, 1600);
      } catch { /* ignore clipboard denial */ }
    });
    $("tab-tweaks").addEventListener("click", () => {
      activeTab = "tweaks";
      $("tab-tweaks").classList.add("active");
      $("tab-tweaks").setAttribute("aria-selected", "true");
      $("tab-repairs").classList.remove("active");
      $("tab-repairs").setAttribute("aria-selected", "false");
      populateCategories();
      renderCatalog();
    });
    $("tab-repairs").addEventListener("click", () => {
      activeTab = "repairs";
      $("tab-repairs").classList.add("active");
      $("tab-repairs").setAttribute("aria-selected", "true");
      $("tab-tweaks").classList.remove("active");
      $("tab-tweaks").setAttribute("aria-selected", "false");
      populateCategories();
      renderCatalog();
    });
    for (const id of ["search-input", "category-filter", "risk-filter", "tier-filter"]) {
      $(id).addEventListener("input", renderCatalog);
      $(id).addEventListener("change", renderCatalog);
    }
    $("reset-filters").addEventListener("click", () => {
      $("search-input").value = "";
      $("category-filter").value = "all";
      $("risk-filter").value = "all";
      $("tier-filter").value = "all";
      renderCatalog();
    });

    try {
      const resp = await fetch("data/catalog.json", { cache: "no-cache" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      data = await resp.json();
      $("app-version").textContent = `v${data.version}`;
      $("stat-tweaks").textContent = String(data.stats.tweaks);
      $("stat-free").textContent = String(data.stats.freeTweaks);
      $("stat-repairs").textContent = String(data.stats.repairCards);
      $("stat-steps").textContent = String(data.stats.repairSteps);
      populateCategories();
      renderCatalog();
    } catch (err) {
      const box = $("catalog-error");
      box.classList.remove("hidden");
      box.textContent = `Unable to load data/catalog.json (${err.message}). Open this site via HTTP/GitHub Pages (e.g. python -m http.server in docs/site).`;
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
