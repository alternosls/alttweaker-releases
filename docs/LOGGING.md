# Логирование и прозрачный журнал изменений AltTweaker

AltTweaker фиксирует каждое изменение системы в двух взаимодополняющих форматах, чтобы вы могли в любой момент проверить, **что именно** и **как** было изменено («Было → Стало»), а при необходимости экспортировать отчёт или приложить его к баг-репорту.

## Где хранятся логи

| Файл | Расположение | Назначение | Ротация |
|---|---|---|---|
| **Журнал изменений (JSONL)** | `%APPDATA%\AltTweaker\logs\changes-YYYYMM.jsonl` | Машиночитаемый лог «Было → Стало» (1 JSON-строка = 1 операция) | Помесячно, хранится 12 месяцев |
| **Текстовый журнал приложения** | `%APPDATA%\AltTweaker\logs\wtweakerYYYYMMDD.log` | Подробный лог Serilog, включая строки `CHANGE [...]` и диагностику | Ежедневно, до 10 МБ на файл, хранится 14 файлов |
| **Снимки системы (Snapshot v2)** | `%ProgramData%\AltTweaker\admin\snapshots\*.json` | Подписанные HMAC снимки `Baseline`, `Auto` и `Manual` для точного отката | `Baseline` и `Manual` бессрочно, до 30 последних `Auto` |

Быстро открыть папку логов можно из окна **«История действий» → «Открыть папку логов»** или в **Настройках → «Открыть папку данных»**.

---

## Формат JSONL (`schemaVersion: 1`)

Каждая строка в `changes-YYYYMM.jsonl` — независимый JSON-объект UTF-8 без BOM:

```json
{
  "schemaVersion": 1,
  "id": "b7f2c9a18e2444d69c92a4b0b8e3015f",
  "ts": "2026-12-15T12:04:18.4120000Z",
  "appVersion": "v1.3.25",
  "op": "apply",
  "source": "ручной",
  "tweakId": "disable_telemetry",
  "tweakName": "Отключить телеметрию Windows",
  "ok": true,
  "verified": true,
  "reason": "",
  "durationMs": 14,
  "snapshotId": "auto-20261215-120415-a1b2c3",
  "changes": [
    {
      "kind": "registry",
      "target": "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection",
      "name": "AllowTelemetry",
      "valueType": "DWord",
      "beforeExists": false,
      "beforeValue": "",
      "beforeKind": "String",
      "afterExists": true,
      "afterValue": "0",
      "afterKind": "DWord",
      "restoreMode": "exact",
      "tweakId": "disable_telemetry"
    }
  ]
}
```

### Поля записи

| Поле | Тип | Описание |
|---|---|---|
| `schemaVersion` | `int` | Версия схемы (`1`). |
| `id` | `string` | Уникальный идентификатор операции. |
| `ts` | `string` | Время завершения операции в UTC (ISO-8601). |
| `appVersion` | `string` | Версия AltTweaker (`v1.3.25`). |
| `op` | `string` | Тип операции: `apply`, `revert`, `restore`, `snapshot_restore`, `repair`, `repair_restore`. |
| `source` | `string` | Источник: `ручной`, `ручной выбор`, `пресет`, `опросник`, `snapshot`, `repair` и др. |
| `tweakId` / `tweakName` | `string` | Идентификатор и отображаемое имя твика, шага ремонта или снимка. |
| `ok` / `verified` | `bool` | Успешность команды и подтверждение фактической проверкой `Check`. |
| `reason` | `string` | Локализованная причина отказа (пусто при успехе). IP-адреса автоматически скрываются. |
| `durationMs` | `int` | Длительность выполнения операции в миллисекундах. |
| `snapshotId` | `string?` | Идентификатор связанного пакетного или восстанавливаемого снимка (если применимо). |
| `changes` | `MutationRecord[]` | Список всех фактически изменённых ресурсов «Было → Стало». |

### Поддерживаемые виды ресурсов (`changes[].kind`)

1. **`registry`** — параметры реестра (`DWord`, `QWord`, `String`, `ExpandString`, `MultiStringEsc`, `Binary`).
   - Пример: `HKLM\SYSTEM\CurrentControlSet\Control\Power!HibernateEnabled: 1 (DWord) -> 0 (DWord)`
2. **`service`** — тип запуска (`Start`: `0..4`) и состояние (`Running`/`Stopped`) служб через SCM.
   - Пример: `SysMain!Start: 2 (ServiceStart) -> 4 (ServiceStart)`
3. **`task`** — состояние задач планировщика Windows (`Enabled`/`Disabled`/`Exists`).
   - Пример: `Microsoft\Windows\Application Experience\Microsoft Compatibility Appraiser!Enabled: Enabled -> Disabled`
4. **`power`** — активная схема питания (`PowerScheme`), параметры AC/DC (`PowerAcDc`) и гибернация (`PowerHibernate`).
   - Пример: `active_scheme!ActiveScheme: 381b4222-... -> 8c5e7fda-...`
5. **`bcd`** — параметры загрузчика Windows (`useplatformclock`, `disabledynamictick`, `tscsyncpolicy`, `hypervisorlaunchtype`, `nx`, `quietboot`).
   - Пример: `useplatformclock!{guid}: <отсутствует> -> no (BcdFlag)`
6. **`netsh`** — сетевые параметры TCP и профили брандмауэра (`advfirewall`).
   - Пример: `advfirewall!publicprofile: on (FirewallState) -> off (FirewallState)`
7. **`mitigation`** — системные политики `ProcessMitigation` (`ForceRelocateImages`, `BlockDynamicCode`).
   - Пример: `ForceRelocateImages!System: NOTSET (Mitigation) -> OFF (Mitigation)`
8. **`appx`** — удаление и повторная регистрация UWP-пакетов текущего пользователя (`restoreMode: "best_effort"`).
   - Пример: `Microsoft.549981C3F5F10_... !remove_cortana: Installed -> <отсутствует>`

---

## Текстовый формат (`wtweakerYYYYMMDD.log`)

Шаблон строк Serilog:

```text
{Timestamp:yyyy-MM-dd HH:mm:ss.fff zzz} [{Level:u3}] [{SourceContext}] {Message:lj}
```

Для каждой мутации записывается строка с префиксом `CHANGE`:

```text
2026-12-15 15:04:18.410 +03:00 [INF] [] CHANGE [disable_telemetry] (apply) REGISTRY HKLM\SOFTWARE\Policies\Microsoft\Windows\DataCollection!AllowTelemetry: <отсутствует> -> 0 (DWord)
2026-12-15 15:04:18.412 +03:00 [INF] [] AUDIT твик: apply disable_telemetry [Privacy/Safe] — успех, подтверждено Check источник: ручной
```

---

## Конфиденциальность и отправка в баг-репорт

- В журнал **никогда** не попадают лицензионные ключи, токены, HWID, пароли и секретные файлы.
- Все IP-адреса в сообщениях об ошибках автоматически маскируются (`IpAddressRedactor`).
- Для отправки баг-репорта используйте кнопку **«Собрать диагностический архив (ZIP)»** в окне «О программе» или «Настройки»: архив дополнительно очищает имя пользователя Windows (`%USERNAME%`) и пути профиля перед сохранением ZIP на Рабочий стол.
