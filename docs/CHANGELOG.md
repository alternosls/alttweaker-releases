# Changelog

Все заметные изменения AltTweaker фиксируются в этом файле в формате [Keep a Changelog](https://keepachangelog.com/ru/1.1.0/).

## [1.3.28] — 2026-12-22

### Безопасность и защита (Эпик 1)
- **Нативное ядро `AltTweaker.Core.Native` (NativeAOT x64)**: проверка `wt3`-лизингов, сессионных capability-токенов, расшифровки Full Vault в нативной памяти и антиотладочных проб с проверкой SHA-256 DLL перед загрузкой.
- **Encrypted Full Vault (`full_vault.bin`)**: технические рецепты всех 79 платных твиков вынесены из управляемого IL в зашифрованный AES-256-GCM контейнер с привязкой к серверному `wt3vk`-ключу (обратная совместимость с `1.3.27` сохранена).
- **StringShield и `IntegrityGuard` v2**: маскирование критичных строк (`StringShield`), включая остаточные пути `SmartAuditService`, детектор профилировщиков/инъекций (`0Harmony`/`MonoMod`/`dnlib`), самохэш бинарника и QA-гейт `check-hardening.ps1`.

### Прозрачность, совместимость и Dry-Run (Эпик 2)
- **Фильтры совместимости**: бейджи и фильтр ноутбуков (`NotRecommendedOnLaptop`), верхние границы сборок ОС (`MaxWindowsBuild`) и гибридный `ExportCatalog` (Free-твики показывают открытые ключи, Full — без утечки рецептов).
- **Dry-Run предпросмотр (`DryRunPlanner` / `DryRunPreviewWindow`)**: единый просмотр «Было → Стало» до применения изменений.

### Smart Audit, System A/B, профили и восстановление (Эпик 3)
- **Smart Audit и защита античитов (`AntiCheatDetector`)**: read-only диагностика с определением Vanguard/FACEIT/EAC/BattlEye и автоматической защитой VBS/HVCI.
- **System A/B и PNG-карточка (`AbCardRenderer`)**: сравнение метрик «До / После» с экспортом карточки результатов в Full.
- **Коды профилей `ALT1-...` (`ProfileCodeService`)**: компактный обмен конфигурациями с CRC-16-CCITT и обязательным предпросмотром Dry-Run.
- **Safe Mode Recovery (`SafeModeRecoveryGenerator`)**: автономный пакет отката (`.cmd` + `.ps1` + SHA-256 манифест) для Safe Mode и WinRE.

### Понятный UX, глобальные пресеты и обновления (Эпик 4)
- **Структурированные описания (`TweakDescriptionParser`) и поиск (`TweakSearch`)**: очистка 237 шаблонных описаний, быстрые чипы и теги.
- **Глобальные пресеты (`Safe` / `Esports` / `Laptop`)**: подбор через `PresetSelection.ResolveGlobal` строго с Dry-Run предпросмотром и защитой античитов.
- **Changelog в уведомлениях об обновлении**: парсинг и безопасное отображение `changelog` из подписанного `version.json` на Панели и при публикации через `publish_github_update.ps1`.

### Дистрибуция, сайт и исправления окна (Эпик 5)
- **Однострочный установщик `/install.ps1` и Winget**: проверенный Ed25519 (RFC 8032), `HttpWebRequest` с валидацией каждого редиректа, лимитами байт, защитой от даунгрейда, `.staging`/`.bak` откатом и генератором манифестов Winget `1.6.0`.
- **Лендинг и Wiki (`docs/site/`)**: строгий CSP (`object-src 'none'`), RU/EN, вкладки установки, SVG-схемы экранов, матрица Free vs Full, Wiki и честный экспортер замеров `export-site-benchmarks.mjs` (`pending_hardware_runs` без фейковых FPS).
- **Системный трей**: исправлено закрытие и повторное открытие главного окна из трея.

---

## [1.3.27] — 2026-12-15

### Исправления функции очистки памяти и настроек
- **Корректное локальное время «Последняя очистка» (`SettingsView.FormatMemoryLastRun`)**: устранён сдвиг на часовой пояс (ранее `MemoryLastRun` в UTC выводился без `.ToLocalTime()`, например `13:14` вместо `16:14` в `UTC+3`); для прошлых дней добавляется дата (`dd.MM HH:mm`).
- **Режим «Когда память занята больше чем на…» и расписание (`MemoryCleanupService`)**:
  - Таймер теперь опрашивает состояние раз в минуту в обоих режимах (в режиме порога больше не ждёт скрытый интервал из второго режима до 2 часов, а реагирует за ≤ 1 мин с защитным 5-минутным кулдауном).
  - В режиме интервала после ручной «Очистить сейчас» следующее окно считается ровно через `N` минут, после закрытия игры очистка проходит за ≤ 1 мин, а обычное ожидание больше не засоряет статус пропуска.
  - При старте `_lastRun` подхватывается из `settings.MemoryLastRun` (без лишнего дубля при рестарте), добавлена защита от отката системных часов назад, потокобезопасность `_lastRun`/`_disposed`, безопасная работа с `Dispatcher` и честное `Performed = false` при ошибке.
- **Защита игр и нативный Win32-слой**:
  - При снятой галочке «Не очищать память, пока запущена игра» фоновая очистка действительно работает во время D3D-игр (`QUNS_RUNNING_D3D_FULL_SCREEN`) и безрамочных игр из списка `GameProtectProcesses` (активное окно при этом не подрезается), а полноэкранное видео и презентации по-прежнему уважаются; при включённой галочке в статусе приоритетно выводится имя запущенной игры.
  - `TryTrimProcess` переведён с `PROCESS_ALL_ACCESS` (`process.Handle`) на минимальные права `OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION | PROCESS_SET_QUOTA)` с пропуском `Idle (0)` / `System (4)`.
  - В `PurgeStandbyList` добавлена проверка `Marshal.GetLastWin32Error() == 0` после `AdjustTokenPrivileges` (`ERROR_NOT_ALL_ASSIGNED`) и hex-форматирование `NTSTATUS`; `NormalizeProcessName` сохраняет точки внутри имени процесса.
- **Интерфейс, тосты и вёрстка (`SettingsView`, `DashboardView`, `ProgramsLoc`)**:
  - Исправлено смещение к центру всех подсказок с `MaxWidth` в `SettingsView.xaml` (`HorizontalAlignment="Left"`), включён `IsMoveToPointEnabled="True"` и сброс ползунка по `LostKeyboardFocus`/`Unloaded` с `Math.Round`.
  - Строка статуса памяти обновляется каждые 5 секунд пока открыты Настройки и по `StateChanged`; убран перезапис подписи `Очищаю память…`; добавлен откат блока настроек памяти при сбое `Save()`.
  - Уточнены тексты и тосты (RU/EN/UK + кнопка на Панели): честный `Memory.Nothing` после выполненной очистки, отдельный `Memory.AlreadyRunning`, локализованный `paid-gate` и индикация `Очищаю память…` на Панели.

---

## [1.3.26] — 2026-12-15

### Безопасность и защита
- **Жёсткая проверка импортируемых снимков (`.altsnap.json`, `SystemSnapshotStore`)**:
  - Запрещён импорт создания/удаления задач планировщика через XML, записи в `HKCR`/`HKU` и 24 критические ветки LPE/персистентности (IFEO, Run, LSA, Defender и др.), критических служб, опасных флагов BCD (`testsigning`/`nointegritychecks`/`debug`), отключения брандмауэра и митигаций.
  - Флаг `manual-point` снимается при импорте, чтобы импортированный файл не мог обойти 3-стороннюю проверку конфликтов; открытый файловый дескриптор без перехода по reparse-точкам (`OpenRegularFileReadNoFollow`) и проверка родительских каталогов (`EnsureNoLinkReparseAncestors`).
- **Защита диагностических архивов и журналов (`DiagnosticArchiveService`, `IpAddressRedactor`, `ChangeJournal`)**:
  - Исправлена маскировка 24-символьных ключей лицензии, URL `*.supabase.co`, Windows SID, JSON-полей секретов, кириллических `\uXXXX` + `\\` путей профиля, IP/MAC на границах с двоеточием (`host:192.168.1.42`, `MAC:...`).
  - Строгий фильтр имён файлов журнала `^changes-\d{6}\.jsonl$`, нейтрализация CSV-инъекций формул (`=`, `+`, `-`, `@`), исключение сырого XML задач из `Extra`, одноразовый дескриптор append без reparse.
- **Укрепление команд и обфускации (`NetworkService`, `ServiceManager`, `IntegrityGuard`, `obfuscar.xml`)**:
  - Валидация токенов `netsh` и имён служб; исключение из переименования Obfuscar 9 внутренних `enum` (`AppEdition`, `StartupSource`, `RepairStatus`, `LicenseState`, `TaskQueryState`, `TaskEnabledState`, `RevertStatus`, `UninstallGate`, `ServiceProbeState`), чтобы `.ToString()` в релизном EXE не выдавал корейские символы; проверка `diagnostic-summary-formatting` в `--artifact-selftest`.
  - Отключаемый тестовый шов `IntegrityGuard` вырезан из релизной сборки (`#if !DISABLE_TEST_SEAMS || SELFTEST`).

### Нативное ядро, откат и многопоточность
- **`PackageTrust` (WinTrust / `.cat`)**: исправлены флаги проверки (`WTD_CACHE_ONLY_URL_RETRIEVAL | WTD_REVOCATION_CHECK_NONE`), корректный цикл по алгоритмам `SHA256`/`SHA1` и всем каталогам `.cat` с единым `SafeFileHandle` и безопасной очисткой `HGlobal`/`hWVTStateData`.
- **`NativeTaskScheduler`, `NativeStorageProbe`, `SystemProtectionTweaks`, `PowerService`, `InstalledProgramService`**: fail-closed чтение `MitigationOptions`, проверка `DeviceType == 7` и `PhysicalDrive16` / USB/SD/Virtual в storage-пробе, дедупликация версий MSIX/AppX по семейству, единые хуки `!ProcessService.HasTestHook`, исправление пути `C:\WinTemp\Users\<SID>` и неблокирующее коалесцирование холодного кэша в `BcdCache` и `AppRemovalService`.
- **Точность откатов и журналов**: исправлен сброс `RestoredKeys` при повторном откате снимков, сохранение `manual-point|<extra>`, запись отката брандмауэра, потокобезопасность `AbSeriesStore` (с проверкой `null` в `Runs`) и сбор мутаций `RepairEngine` в `finally`.

### Интерфейс, кнопки и диалоги
- **Устранены все оставшиеся `async void`-обработчики в `Views/*.xaml.cs` (0 из 9)**: переведены на `UiErrorBoundary.Run` (`SettingsView`, `CleanupView`, `RestorePointsDialog`, `StartupView`).
- **Опросник (`SurveyView` / `SurveyViewModel`)**: устранён сброс привязки `{Binding CanApply}` при обновлении гейта издания, `ApplySelectedCommand` связан с `CanExecute = nameof(CanApply)`, добавлено снятие выбора клавишей `Space`.
- **Снимки и История (`SnapshotsWindow`, `HistoryWindow`, `DialogService`)**: корректный `Owner` для вложенных модальных диалогов, `IsCancel="True"` для `Esc`, пересчёт кнопки отката и предупреждения о перезагрузке при переключении «Пропускать конфликты», синхронизация тумблеров главного окна после отката снимка (`RefreshTweakStates`), дебаунс поиска и фоновые чтение/экспорт, безопасный запуск `explorer.exe`, видимые ошибки удаления и копирования.
- **Настройки, Исправления, Автозагрузка, Программы, Службы, Замеры, GPU**: ручная кнопка «Проверить обновления» обходит 5-минутный фоновый кулдаун (`bypassCooldown: true`), смена языка проверяет занятость до мутации настроек, проверка возврата `Settings.Save()` с тостом, защита карточек `RepairsView` во время активного прогона и обновление `MainViewModel` после отката связанного твика, защита от повторного запуска деинсталлятора той же программы, сохранение фильтра `ProgramsViewModel` при загрузке, блокировка тулбара `ServicesView` при занятости, честный отчёт `StartupViewModel.RevertAll`, проверка PresentMon в `BenchmarkViewModel.BrowseAsync` в фоне, фоновая загрузка последнего замера на Панели.

### Документация и доставка
- **Исправлен `tools/docs/export-catalog`**: корректно выгружаются `RollbackDefault.Name` и `RollbackDefault.Off` (все 239+ заводских откатов теперь заполнены в `docs/TWEAKS.md`, `docs/TWEAKS.en.md` и `docs/site/data/catalog.json`).
- **Веб-каталог (`docs/site/`)**: добавлен CSP, `rel="noopener noreferrer"`, валидация `localStorage` и классов риска; включены GitHub Issues (с формами) и GitHub Pages в `alternosls/alttweaker-releases`, обновлена раздача в Cloudflare Worker `alttweaker-download`.

---

## [1.3.25] — 2026-12-15

### Добавлено
- **Унифицированные снимки и откат v2 (`SystemSnapshotStore`, `MutationRecorder`, `ResourceRestorer`)**:
  - Поддержка 8 типов системных ресурсов: реестр, службы Windows, задачи планировщика, схемы и параметры питания, BCD, сетевые адаптеры, AppX-пакеты и настройки митигаций/брандмауэра.
  - Автоматический базовый снимок (`baseline`, first-wins), автоматические пакетные снимки (`auto`) и ручные именованные снимки (`manual`) в `%ProgramData%\AltTweaker\admin\snapshots\` с подписью HMAC-SHA256.
  - Экспорт и импорт портативных снимков `.altsnap.json` с проверкой SHA-256 и валидацией путей.
  - 3-стороннее предпросмотр-сравнение (baseline / текущее состояние / внешние конфликты) и аварийно-устойчивый LIFO-откат с сохранением прогресса (`RestoredKeys`).
  - Новое окно **«Снимки»** (`SnapshotsWindow`) и одноразовый бейдж `ДЕЙСТВИЕ` в карточках твиков.
- **Прозрачный журнал изменений «Было → Стало» (`ChangeJournal`) и `HistoryWindow` v2**:
  - Помесячный структурированный журнал `%APPDATA%\AltTweaker\logs\changes-YYYYMM.jsonl` (`schemaVersion: 1`) с фиксацией фактических мутаций до/после, времени выполнения, источника, статуса проверки и редактированием IP/MAC-адресов.
  - Обновлённое окно истории с поиском, фильтрами по типу операции и ошибкам, раскрываемой таблицей diff, копированием diff, постраничной загрузкой и экспортом в JSONL / CSV / TXT.
  - Спецификация формата в [docs/LOGGING.md](docs/LOGGING.md).
- **Публичный автогенерируемый каталог и документация**:
  - Автогенератор `tools/docs/export-catalog` с проверкой `--check` в CI и `run-all.ps1`: [docs/TWEAKS.md](docs/TWEAKS.md) (RU), [docs/TWEAKS.en.md](docs/TWEAKS.en.md) (EN), [docs/REPAIRS.md](docs/REPAIRS.md), [docs/site/data/catalog.json](docs/site/data/catalog.json).
  - Статический веб-каталог (`docs/site/`) с живым поиском и фильтрами по категориям, риску и редакции.
  - [docs/FAQ.md](docs/FAQ.md), [README.en.md](README.en.md) и шаблоны GitHub Issue Forms для репозитория релизов.
- **Сбор диагностического архива (ZIP) и быстрый баг-репорт**:
  - Кнопки **«Собрать диагностический архив (ZIP)»** и **«Сообщить об ошибке (GitHub)»** в окне «О программе» и в Настройках.
  - Автоматическая очистка (scrubbing) IP/MAC, имени пользователя, `%USERPROFILE%`, JWT-токенов и ключей лицензии; `license.dat`, бэкапы и ключи HMAC никогда не включаются в архив.

### Ускорение и оптимизация
- **Нативные Win32/COM-пути на чистом C#** (без спавна PowerShell/CLI в горячих сценариях):
  - `PackageTrust.InspectSignature` (`WinVerifyTrust` + Windows Catalog `.cat` fallback) — проверка подписей автозагрузки в десятки раз быстрее.
  - `NativeTaskScheduler` (COM Task Scheduler 2.0 через `IDispatch`) — чтение, переключение и перечисление задач планировщика без `schtasks.exe`.
  - `PowerService` и `PowerSettingsBackup` — прямые вызовы `powrprof.dll` вместо `powercfg.exe`.
  - `SystemProtectionTweaks` — прямое декодирование бинарного `MitigationOptions` из реестра вместо `Get-ProcessMitigation`.
  - `InstalledProgramService` — быстрое чтение MSIX/AppX-пакетов из ветки реестра AppModel (~5 мс вместо ~1,5 с PowerShell).
  - `NativeStorageProbe` (`DeviceIoControl`) — определение типа системного диска (NVMe/SSD/HDD) без WMI.
  - Параллельный прогрев кэшей в `TweakEngine.CheckAllStatuses()` и zero-allocation fast-path разбора CSV в `PresentMonCsv`.
- **Сжатие single-file бандла (`EnableCompressionInSingleFile=true`)** и ограничение спутниковых ресурсов языками `en;ru;uk`: размер `AltTweaker.exe` уменьшен со ~155 МБ до ~66 МБ.

### Безопасность и защита
- Усилены слои обфускации релизного артефакта: Obfuscar (`UseKoreanNames`, `ReuseNames`, `HideStrings`, `OptimizeMethods`, `SuppressIldasm`), ConfuserEx (`ctrl flow intensity=90`, `predicate=expression`, `depth=6`, `junk=true`, `ref proxy strong` + `typeErasure=true`, `anti debug safe`), а также расширенные нативные антиотладочные проверки в `IntegrityGuard` (`IsDebuggerPresent`, `CheckRemoteDebuggerPresent`, `NtQueryInformationProcess`).
- Закрыты все пропуски метаданных каталога (`Paths` для AppX-твиков и `timer_resolution`, `Description` для `disable_firewall_all`).
- Исправлено 15 точечных проверок в `--artifact-selftest` (добавлены проверки сериализации `SystemSnapshotStore` и `ChangeJournal`).

---

## [1.3.24] — 2026-12-02

### Изменено и исправлено
- Исправления каталога и опросника (Wave 3B-2), контракты безопасности реестра, служб и хранилища.
- Опубликована основная лента GitHub (5 частей по 32 МиБ) и резервная раздача Cloudflare Static Assets.
- Переходная лента Supabase сохранена на `1.3.22` для старых установок.

---

## [1.3.23] — 2026-11-28

### Изменено и исправлено
- Усиление конвейера доставки обновлений, проверка целостности опубликованных частей и Ed25519-подписей манифеста.
- Исправления стабильности автозагрузки, откатов BCD/VBS и защиты от reparse-точек.

---

## [1.3.22] — 2026-11-20

### Добавлено и исправлено
- Переход на приоритетную ленту обновлений GitHub Raw с поддержкой HTTPS-редиректов и резервным переходом на Supabase.
- Исправлена ошибка WPF в процессе установки обновления, проявлявшаяся в `1.3.21`.
  > **Обновление с 1.3.21**: клиенты версии `1.3.21` не завершают автоматическую установку обновления из-за ошибки WPF до замены EXE — скачайте актуальный `AltTweaker.exe` вручную со [страницы релизов](https://github.com/alternosls/alttweaker-releases/releases/latest) и замените существующий файл.

---

## [1.3.21] — 2026-11-15

### Изменено
- Последняя версия с первичной лентой обновлений Supabase Storage; для перехода на новые версии требуется ручная замена EXE (см. примечание к `1.3.22`).
