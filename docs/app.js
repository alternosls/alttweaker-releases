(() => {
  const I18N = {
    ru: {
      "nav.showcase": "Обзор",
      "nav.compare": "Free vs Full",
      "nav.benchmarks": "Замеры",
      "nav.catalog": "Каталог",
      "nav.wiki": "Wiki",
      "nav.faq": "FAQ",
      "hero.eyebrow": "Windows 10 / 11 x64 · Без телеметрии · Подпись Ed25519",
      "hero.title": "Системная настройка Windows с полным откатом и проверкой каждого изменения",
      "hero.lead": "Изучите каждое изменение до запуска: Smart Audit с защитой античитов, предпросмотр Dry-Run, HMAC-снимки v2, Safe Mode Recovery, коды профилей ALT1 и честные A/B-замеры.",
      "install.tabExe": "Скачать EXE",
      "install.tabPs": "PowerShell (1 команда)",
      "install.tabWinget": "Winget",
      "install.psNote": "Проверяет Ed25519-подпись манифеста version.json и SHA-256 бинарника перед запуском.",
      "install.wingetNote": "Портативная установка x64 через Windows Package Manager (после публикации пакета).",
      "hero.download": "Скачать последний релиз (GitHub)",
      "hero.copy": "Копировать",
      "hero.copied": "Скопировано",
      "showcase.title": "Витрина интерфейса (SVG-схемы экранов)",
      "showcase.subtitle": "Локальные схемы ключевых экранов без синтетических FPS-цифр. Реальные скриншоты публикуются в docs/site/assets/screens/ после прогонов на чистой Windows.",
      "showcase.capAudit": "Smart Audit: доказательный read-only анализ и защита VBS/HVCI при Vanguard/FACEIT.",
      "showcase.capDryRun": "Dry-Run: точный список изменений Было → Стало до записи в систему.",
      "showcase.capCard": "Карточка твика: «Что делает / + Плюс / − Минус / Кому подходит» + технический блок.",
      "compare.title": "Честное сравнение Free vs Full",
      "compare.colFeature": "Возможность",
      "compare.r1": "163 Free-твика с открытыми ключами и откатом",
      "compare.r2": "79 Full-твиков (защищены в Encrypted Full Vault)",
      "compare.r3": "Smart Audit (read-only диагностика и защита античитов)",
      "compare.r4": "Исправление Full-находок из Smart Audit",
      "compare.r5": "Dry-Run предпросмотр перед применением",
      "compare.r6": "Snapshot v2 (HMAC-SHA256) + Safe Mode Recovery",
      "compare.r7": "Коды профилей ALT1-... и .altprof.json",
      "compare.r8": "System A/B замер («До / После»)",
      "compare.textOnly": "Текст",
      "compare.pngCard": "Текст + PNG-карточка",
      "compare.r9": "92 карточки исправлений (186 шагов)",
      "compare.r10": "Глобальные пресеты (Безопасный / Ноутбук / Киберспорт)",
      "compare.safeLaptop": "Безопасный / Ноутбук",
      "compare.allPresets": "Все 3 пресета",
      "compare.r11": "Автоочистка памяти и виджет рабочего стола",
      "compare.cta": "Узнать о Full в Telegram @AltTweaker",
      "bench.title": "Доказательные замеры (PresentMon / CapFrameX)",
      "bench.subtitle": "Публикуются только реальные прогоны на классах стендов budget / midrange / highend, включая отрицательные дельты без сглаживания.",
      "bench.pending": "Ожидают публикации результаты стендовых замеров",
      "bench.published": "Опубликованы стендовые замеры",
      "bench.emptyNote": "Сейчас файл data/benchmarks.json находится в честном статусе pending_hardware_runs — фейковые FPS не публикуются. Заполнить его можно через tools/benchmarks/export-site-benchmarks.mjs из реальных AbExport ZIP или CapFrameX JSON.",
      "wiki.title": "Wiki и база знаний",
      "wiki.acTitle": "1. Совместимость с античитами",
      "wiki.acBody": "Smart Audit определяет Riot Vanguard, FACEIT AC, Easy Anti-Cheat и BattlEye. Если обнаружены Vanguard/FACEIT или проба завершилась неопределённо, VBS/HVCI автоматически помечается как AntiCheatProtected — disable_vbs никогда не предлагается и не применяется автоматически.",
      "wiki.rbTitle": "2. Как работает откат (Snapshot v2 + Safe Mode)",
      "wiki.rbBody": "До первой записи создаётся Baseline в защищённой папке ProgramData (HMAC-SHA256). Поддерживаются 8 типов ресурсов (реестр, службы, задачи, питание, BCD, сеть, AppX, митигации), 3-сторонний diff конфликтов, JSONL-журнал changes-YYYYMM.jsonl и автономный пакет Safe Mode Recovery (.cmd + .ps1 + SHA-256 манифест).",
      "wiki.profTitle": "3. Коды профилей ALT1-... и .altprof.json",
      "wiki.profBody": "Коды ALT1 кодируют выбор из 242 твиков (bitset/varint + deflate + CRC-16-CCITT, Crockford Base32). При импорте профиль проверяется по CRC, железу/ОС (TweakEligibility) и границам Free/Full, после чего всегда открывается Dry-Run предпросмотр — молчаливого применения нет.",
      "wiki.benchTitle": "4. Методика честных A/B-замеров",
      "wiki.benchBody": "Замеры выполняются через PresentMon или CapFrameX на одной и той же сцене с одинаковым драйвером и настройками игры. Фиксируются Avg FPS, 1% Low, 0.1% Low, Frame Time P99 (ms) и длинные кадры/мин. Отрицательные дельты публикуются так же открыто, как положительные.",
      "catalog.vaultRedacted": "Защищено в Full Vault — точные ключи и значения видны в Dry-Run предпросмотре внутри Full-версии.",
      "stats.tweaks": "Проверенных твиков",
      "stats.free": "Доступно в Free",
      "stats.repairs": "Карточек исправлений",
      "stats.steps": "Шагов восстановления",
      "catalog.title": "Гибридный каталог твиков и исправлений",
      "catalog.subtitle": "Автоматически сгенерировано из сборки AltTweaker. Free-твики показывают точные ключи; Full-твики защищены в Full Vault.",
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
      "faq.title": "Частые вопросы",
      "faq.q1": "Почему SmartScreen или антивирус может показать предупреждение?",
      "faq.a1": "AltTweaker распространяется как защищённый бинарник без коммерческого EV/OV-сертификата Authenticode. Всегда сверяйте SHA-256 файла с официальным GitHub Release и подписанным version.json.",
      "faq.q2": "Совместим ли AltTweaker с FACEIT AC, Riot Vanguard и Easy Anti-Cheat?",
      "faq.a2": "Твики Safe и Moderate не внедряются в игры. Smart Audit и глобальный пресет «Киберспорт» автоматически исключают disable_vbs при наличии Vanguard или FACEIT.",
      "faq.q3": "Что делать, если ПК не загружается после опасных твиков?",
      "faq.a3": "Экспортируйте Safe Mode Recovery заранее (в Настройках или окне Снимков). Скрипт AltTweaker-SafeRecovery.cmd работает в Safe Mode/WinRE без самого приложения и .NET 10, проверяет SHA-256 манифеста и умеет откатывать реестр, службы, задачи, BCD, питание и Winlogon Shell."
    },
    en: {
      "nav.showcase": "Showcase",
      "nav.compare": "Free vs Full",
      "nav.benchmarks": "Benchmarks",
      "nav.catalog": "Catalog",
      "nav.wiki": "Wiki",
      "nav.faq": "FAQ",
      "hero.eyebrow": "Windows 10 / 11 x64 · Zero Telemetry · Ed25519 Signed Updates",
      "hero.title": "Windows system tuning with full rollback and verifiable change logs",
      "hero.lead": "Review every change before applying: anti-cheat-aware Smart Audit, Dry-Run preview, HMAC snapshots v2, Safe Mode Recovery, ALT1 profile codes, and honest A/B benchmarks.",
      "install.tabExe": "Download EXE",
      "install.tabPs": "PowerShell (1 command)",
      "install.tabWinget": "Winget",
      "install.psNote": "Verifies the Ed25519 signature of version.json and binary SHA-256 before launching.",
      "install.wingetNote": "Portable x64 installation via Windows Package Manager (after package publication).",
      "hero.download": "Download Latest Release (GitHub)",
      "hero.copy": "Copy",
      "hero.copied": "Copied",
      "showcase.title": "Product Showcase (SVG UI Schematics)",
      "showcase.subtitle": "Local UI layout schematics with zero synthetic FPS numbers. Real screenshots are published under docs/site/assets/screens/ after live Windows runs.",
      "showcase.capAudit": "Smart Audit: evidence-based read-only scan with VBS/HVCI protection for Vanguard/FACEIT.",
      "showcase.capDryRun": "Dry-Run: exact Before → After diff before anything is written to Windows.",
      "showcase.capCard": "Tweak card: What it does / + Benefit / − Trade-off / Who should use it + collapsible technical block.",
      "compare.title": "Honest Free vs Full Comparison",
      "compare.colFeature": "Feature",
      "compare.r1": "163 Free tweaks with open keys & rollback",
      "compare.r2": "79 Full tweaks (protected inside Encrypted Full Vault)",
      "compare.r3": "Smart Audit (read-only diagnostics & anti-cheat safety)",
      "compare.r4": "Fix Full findings from Smart Audit",
      "compare.r5": "Dry-Run preview before apply",
      "compare.r6": "Snapshot v2 (HMAC-SHA256) + Safe Mode Recovery",
      "compare.r7": "ALT1-... profile codes & .altprof.json",
      "compare.r8": "System A/B measurement (Before / After)",
      "compare.textOnly": "Text",
      "compare.pngCard": "Text + PNG card",
      "compare.r9": "92 repair cards (186 steps)",
      "compare.r10": "Global presets (Safe / Laptop / Esports)",
      "compare.safeLaptop": "Safe / Laptop",
      "compare.allPresets": "All 3 presets",
      "compare.r11": "Auto RAM cleanup & desktop widget",
      "compare.cta": "Learn about Full on Telegram @AltTweaker",
      "bench.title": "Evidence-Based Benchmarks (PresentMon / CapFrameX)",
      "bench.subtitle": "Only real hardware runs across budget / midrange / highend classes are published, including negative deltas without smoothing.",
      "bench.pending": "Awaiting published hardware benchmark runs",
      "bench.published": "Hardware benchmark runs published",
      "bench.emptyNote": "data/benchmarks.json is honestly set to pending_hardware_runs — zero fake FPS numbers are published. Populate it with tools/benchmarks/export-site-benchmarks.mjs from real AbExport ZIP or CapFrameX JSON files.",
      "wiki.title": "Wiki & Knowledge Base",
      "wiki.acTitle": "1. Anti-Cheat Compatibility",
      "wiki.acBody": "Smart Audit detects Riot Vanguard, FACEIT AC, Easy Anti-Cheat, and BattlEye. If Vanguard/FACEIT are found or a probe is inconclusive, VBS/HVCI is marked AntiCheatProtected and disable_vbs is never offered or auto-applied.",
      "wiki.rbTitle": "2. How Rollback Works (Snapshot v2 + Safe Mode)",
      "wiki.rbBody": "Before the first write, a Baseline is saved in protected ProgramData (HMAC-SHA256). 8 resource types, 3-way conflict diff, JSONL journal changes-YYYYMM.jsonl, and standalone Safe Mode Recovery (.cmd + .ps1 + SHA-256 manifest) are supported.",
      "wiki.profTitle": "3. Profile Codes (ALT1-... & .altprof.json)",
      "wiki.profBody": "ALT1 codes encode selections across 242 tweaks (bitset/varint + deflate + CRC-16-CCITT, Crockford Base32). Imports verify CRC, hardware/OS eligibility, and Free/Full boundaries, and always open Dry-Run preview before applying.",
      "wiki.benchTitle": "4. Honest A/B Benchmark Methodology",
      "wiki.benchBody": "Captures use PresentMon or CapFrameX on identical scenes, drivers, and game settings. Avg FPS, 1% Low, 0.1% Low, Frame Time P99 (ms), and long frames/min are reported including negative deltas.",
      "catalog.vaultRedacted": "Protected inside Full Vault — exact keys and values are shown in Dry-Run preview inside the Full edition.",
      "stats.tweaks": "Verified tweaks",
      "stats.free": "Included in Free",
      "stats.repairs": "Repair symptom cards",
      "stats.steps": "Atomic repair steps",
      "catalog.title": "Hybrid Tweak & Repair Catalog",
      "catalog.subtitle": "Auto-generated directly from the AltTweaker build. Free tweaks expose exact keys; Full tweaks are protected inside Full Vault.",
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
      "faq.title": "Frequently Asked Questions",
      "faq.q1": "Why might SmartScreen or antivirus warn about AltTweaker.exe?",
      "faq.a1": "AltTweaker is distributed as a protected binary without a commercial EV/OV Authenticode certificate. Always verify SHA-256 against the official GitHub Release and signed version.json.",
      "faq.q2": "Is AltTweaker compatible with FACEIT AC, Riot Vanguard, and EAC?",
      "faq.a2": "Safe and Moderate tweaks never inject into games. Smart Audit and the Esports preset automatically exclude disable_vbs when Vanguard or FACEIT is present.",
      "faq.q3": "What if Windows fails to boot after risky tweaks?",
      "faq.a3": "Export Safe Mode Recovery in advance from Settings or Snapshots. AltTweaker-SafeRecovery.cmd runs in Safe Mode/WinRE without the app or .NET 10, verifies manifest SHA-256, and restores registry, services, tasks, BCD, power plan, and Winlogon Shell."
    }
  };

  const ALLOWED_LANGS = new Set(["ru", "en"]);
  const ALLOWED_THEMES = new Set(["dark", "light"]);
  const ALLOWED_RISKS = new Set(["safe", "moderate", "dangerous"]);

  function safeGetStorage(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  }
  function safeSetStorage(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* ignore private/sandboxed storage errors */ }
  }

  const storedLang = safeGetStorage("altt-lang");
  let lang = ALLOWED_LANGS.has(storedLang) ? storedLang : "ru";
  const storedTheme = safeGetStorage("altt-theme");
  let theme = ALLOWED_THEMES.has(storedTheme)
    ? storedTheme
    : (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  let activeTab = "tweaks";
  let data = null;
  let benchData = null;

  const $ = (id) => document.getElementById(id);

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    $("theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
    safeSetStorage("altt-theme", theme);
  }

  function applyLanguage() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    $("lang-toggle").textContent = lang === "ru" ? "EN" : "RU";
    safeSetStorage("altt-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (typeof val === "string") el.textContent = val;
    });
    $("search-input").placeholder = dict["catalog.searchPlaceholder"];
    populateCategories();
    renderCatalog();
    if (benchData) renderBenchmarks(benchData);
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
          ...(t.pathsRedacted ? [] : (t.paths || []))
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
          : "unknown";
        badges.append(
          makeBadge(t.risk || "Unknown", `badge-${riskSlug}`),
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

        if (t.pathsRedacted) {
          const vn = document.createElement("p");
          vn.className = "vault-note";
          vn.textContent = I18N[lang]["catalog.vaultRedacted"];
          body.appendChild(vn);
        } else if (t.paths && t.paths.length > 0) {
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

        if (!t.pathsRedacted && t.rollbackDefaults && t.rollbackDefaults.length > 0) {
          const h = document.createElement("strong");
          h.className = "subhead";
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
    const installTabs = [
      ["inst-tab-exe", "inst-pane-exe"],
      ["inst-tab-ps", "inst-pane-ps"],
      ["inst-tab-winget", "inst-pane-winget"],
    ];
    for (const [tabId, paneId] of installTabs) {
      $(tabId).addEventListener("click", () => {
        for (const [t2, p2] of installTabs) {
          const active = t2 === tabId;
          $(t2).classList.toggle("active", active);
          $(t2).setAttribute("aria-selected", active ? "true" : "false");
          $(p2).classList.toggle("hidden", !active);
        }
      });
    }
    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = $(btn.dataset.copyTarget);
        if (!target) return;
        try {
          await navigator.clipboard.writeText(target.textContent);
          btn.textContent = I18N[lang]["hero.copied"];
          setTimeout(() => { btn.textContent = I18N[lang]["hero.copy"]; }, 1600);
        } catch { /* ignore clipboard denial */ }
      });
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
      if (/^\d+\.\d+\.\d+$/.test(data.version)) {
        $("verify-cmd").textContent = `Get-FileHash .\\AltTweaker-${data.version}.exe -Algorithm SHA256`;
      }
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

    try {
      const bResp = await fetch("data/benchmarks.json", { cache: "no-cache" });
      if (bResp.ok) {
        benchData = await bResp.json();
        renderBenchmarks(benchData);
      }
    } catch { /* keep honest pending state */ }
  }

  function renderBenchmarks(bench) {
    const badge = $("bench-status");
    const emptyNote = $("bench-empty-note");
    const charts = $("bench-charts");
    const runs = Array.isArray(bench?.runs) ? bench.runs : [];
    if (runs.length === 0) {
      badge.dataset.i18n = "bench.pending";
      badge.textContent = I18N[lang]["bench.pending"];
      badge.className = "badge badge-moderate";
      emptyNote.classList.remove("hidden");
      charts.classList.add("hidden");
      return;
    }
    badge.dataset.i18n = "bench.published";
    badge.textContent = I18N[lang]["bench.published"];
    badge.className = "badge badge-safe";
    emptyNote.classList.add("hidden");
    charts.classList.remove("hidden");
    charts.textContent = "";
    const NS = "http://www.w3.org/2000/svg";
    for (const run of runs) {
      const card = document.createElement("div");
      card.className = "bench-run";
      const title = document.createElement("strong");
      title.textContent = `${run.game} (${run.rigClass}) — ${run.hardware}`;
      card.appendChild(title);

      // Separate FPS scale from millisecond frame-time scale.
      const fpsMetrics = [
        ["Avg FPS", Number(run.before.avgFps) || 0, Number(run.after.avgFps) || 0],
        ["1% Low", Number(run.before.onePercentLowFps) || 0, Number(run.after.onePercentLowFps) || 0],
        ["0.1% Low", Number(run.before.pointOnePercentLowFps) || 0, Number(run.after.pointOnePercentLowFps) || 0],
      ];
      const maxFps = Math.max(1, ...fpsMetrics.flatMap(m => [m[1], m[2]]));
      const p99Before = Number(run.before.frameTimeP99Ms) || 0;
      const p99After = Number(run.after.frameTimeP99Ms) || 0;
      const maxMs = Math.max(1, p99Before, p99After);

      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 420 156");
      const drawRow = (label, bVal, aVal, scaleMax, y, suffix) => {
        const lbl = document.createElementNS(NS, "text");
        lbl.setAttribute("x", "0"); lbl.setAttribute("y", String(y + 11));
        lbl.setAttribute("fill", "currentColor"); lbl.setAttribute("font-size", "11");
        lbl.textContent = label;
        const bBar = document.createElementNS(NS, "rect");
        bBar.setAttribute("x", "68"); bBar.setAttribute("y", String(y));
        bBar.setAttribute("width", String(Math.max(4, (bVal / scaleMax) * 246)));
        bBar.setAttribute("height", "9"); bBar.setAttribute("rx", "3");
        bBar.setAttribute("fill", "#64748b");
        const aBar = document.createElementNS(NS, "rect");
        aBar.setAttribute("x", "68"); aBar.setAttribute("y", String(y + 11));
        aBar.setAttribute("width", String(Math.max(4, (aVal / scaleMax) * 246)));
        aBar.setAttribute("height", "9"); aBar.setAttribute("rx", "3");
        aBar.setAttribute("fill", "#3b82f6");
        const txt = document.createElementNS(NS, "text");
        txt.setAttribute("x", "322"); txt.setAttribute("y", String(y + 14));
        txt.setAttribute("fill", "currentColor"); txt.setAttribute("font-size", "11");
        txt.textContent = `${bVal} → ${aVal}${suffix}`;
        svg.append(lbl, bBar, aBar, txt);
      };

      fpsMetrics.forEach(([label, bVal, aVal], idx) => drawRow(label, bVal, aVal, maxFps, 12 + idx * 32, ""));
      const sep = document.createElementNS(NS, "line");
      sep.setAttribute("x1", "0"); sep.setAttribute("y1", "110");
      sep.setAttribute("x2", "420"); sep.setAttribute("y2", "110");
      sep.setAttribute("stroke", "currentColor"); sep.setAttribute("stroke-opacity", "0.2");
      svg.appendChild(sep);
      drawRow("P99 ms", p99Before, p99After, maxMs, 118, " ms");
      card.appendChild(svg);

      const stutters = document.createElement("p");
      stutters.className = "install-note muted";
      const sb = run.before.stuttersPerMin ?? "—";
      const sa = run.after.stuttersPerMin ?? "—";
      stutters.textContent = lang === "en"
        ? `Stutters/min: ${sb} → ${sa} · Driver: ${run.driver || "Unknown"} · Date: ${run.testedDate || "unknown"}`
        : `Фризов/мин: ${sb} → ${sa} · Драйвер: ${run.driver || "Unknown"} · Дата: ${run.testedDate || "unknown"}`;
      card.appendChild(stutters);

      charts.appendChild(card);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
