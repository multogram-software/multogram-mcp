<p align="center">
  <img src="assets/banner.webp" alt="Multogram для Claude Code и других ИИ-клиентов" width="100%">
</p>

<p align="center">
  <a href="https://code.claude.com/docs/en/plugins"><img src="https://img.shields.io/badge/Claude_Code-plugin-A855F7" alt="Плагин для Claude Code"></a>
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-44_tools-E119DC" alt="MCP: 44 инструмента"></a>
  <img src="https://img.shields.io/badge/Windows-desktop-555" alt="Windows">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-555" alt="Лицензия MIT"></a>
</p>

<p align="center">
  <a href="#установка">Установка</a> ·
  <a href="#что-можно-попросить">Что можно попросить</a> ·
  <a href="#всё-под-вашим-контролем">Контроль</a> ·
  <a href="#другие-ии-клиенты">Cursor, VS Code, Codex</a> ·
  <a href="skills/multogram/references/tools.md">Все инструменты</a> ·
  <a href="README.md">English</a>
</p>

# Multogram MCP

**Управляйте множеством Telegram-аккаунтов обычными словами.** Спросите «какие аккаунты перестали работать?», и ИИ посмотрит на реальные аккаунты, прокси, задачи и журналы, а потом скажет, что случилось и что делать.

[Multogram](https://multogram.com/a5KWtFY) — программа для Windows, в которой много Telegram-аккаунтов работают из одного окна. Этот репозиторий — её MCP-плагин: он подключает программу к Claude Code, Claude Desktop, Cursor, VS Code, Codex и другим клиентам с поддержкой MCP.

- **Без API-ключей.** Всё работает на вашем компьютере: сервер сам находит открытую программу.
- **Хватает тарифа Free.** Платные тарифы добавляют запуск задач и сборку модулей.
- **Изменения ждут вас.** Multogram показывает, что собирается сделать ИИ, а вы разрешаете или отклоняете.

## Установка

**1. Установите Multogram.** [Скачайте программу](https://multogram.com/fdzR3w8), установите её и войдите в аккаунт. Подробности — в [инструкции по установке](https://multogram.com/ru/docs/install).

**2. Добавьте плагин.** В Claude Code выполните по очереди:

```text
/plugin marketplace add multogram-software/multogram-mcp
```

```text
/plugin install multogram@multogram
```

**3. Перезапустите Claude Code и спросите:**

> Multogram подключён? Покажи краткий обзор.

Claude Code может написать, что одна настройка не задана. Это путь к `mcp.exe`, и значение по умолчанию уже работает. Multogram установлен в другую папку? Выполните `/plugin configure multogram@multogram` и выберите в ней `mcp\mcp.exe`.

Работаете в другом клиенте? Смотрите [Cursor, VS Code, Codex и Claude Desktop](#другие-ии-клиенты).

## Что можно попросить

| Вы говорите | Что происходит |
|---|---|
| *Каким аккаунтам нужно внимание?* | Группирует аккаунты по статусам и объясняет, что значит каждый |
| *Почему ночью остановилась задача?* | Читает задачу и журнал, находит ошибку в документации, называет причину |
| *Добавь аккаунты из D:\Sessions и проверь их* | Импортирует ваши файлы сессий, говорит, что пропущено, и проверяет, какие аккаунты работают |
| *Добавь эти прокси и дай каждому аккаунту свой* | Добавляет и проверяет прокси, назначает только рабочие |
| *Что сделает эта задача, если её запустить?* | Делает пробную проверку: аккаунты, настройки и чего не хватает. Ничего не запускается |
| *Собери модуль, который сохраняет непрочитанные сообщения в файл* | Открывает визуальный конструктор и собирает сценарий по шагам |

Первые четыре запроса работают на Free. Для задач и модулей нужен [Pro или Max](https://multogram.com/Lia62EH): промокод `GITHUB` даёт скидку 10%.

Две команды для Claude Code:

| Команда | Результат |
|---|---|
| `/multogram:status` | Краткий отчёт: что требует внимания, задачи, аккаунты, прокси |
| `/multogram:diagnose <задача>` | Почему задача упала, со строкой журнала, где это видно |

<p align="center">
  <img src="assets/accounts.webp" alt="Аккаунты в Multogram" width="88%">
</p>

## Всё под вашим контролем

ИИ работает с вашими настоящими аккаунтами, поэтому перед изменениями вас спрашивает сам Multogram. Настройки ИИ-клиента на это не влияют.

| Что хочет сделать ИИ | Когда Multogram спрашивает |
|---|---|
| Прочитать аккаунты, задачи, журналы, документацию | Никогда |
| Добавить или проверить аккаунты и прокси, изменить настройки | Один раз за сессию, если вы так разрешите |
| Запустить задачу или модуль, что-то удалить | Каждый раз |
| Поставить задачу на паузу или остановить | Никогда |

**Чего ИИ не видит:** файлы сессий, пароли, пароли прокси, API-ключи и коды входа. Их вы вводите в самом Multogram.

То, что ИИ читает (имена аккаунтов, номера телефонов, журналы), попадает в подключённый вами ИИ-клиент. На эти данные действуют его условия конфиденциальности.

## Другие ИИ-клиенты

Все клиенты запускают одну и ту же программу, без аргументов: `C:\Program Files\Multogram\mcp\mcp.exe`

| Клиент | Куда добавить | Готовый файл |
|---|---|---|
| Claude Desktop | Settings → Developer → Edit Config | [claude-desktop.json](examples/claude-desktop.json) |
| Cursor | `~/.cursor/mcp.json` | [cursor.mcp.json](examples/cursor.mcp.json) |
| VS Code | `.vscode/mcp.json` | [vscode.mcp.json](examples/vscode.mcp.json) |
| Codex | `~/.codex/config.toml` | [codex.config.toml](examples/codex.config.toml) |

Чтобы добавить в Codex и скилл, скопируйте папку [`skills/multogram`](skills/multogram) в `~/.agents/skills/`.

Claude Code без плагина:

```bash
claude mcp add multogram -- "C:\Program Files\Multogram\mcp\mcp.exe"
```

Так вы получите инструменты, но без скилла и двух команд.

## Своя автоматизация

В Multogram есть визуальный конструктор модулей: вы соединяете действия в сценарий и запускаете его на выбранных аккаунтах. На Pro и Max ИИ может собрать модуль по вашему описанию, а вы видите, как он появляется на экране.

<p align="center">
  <img src="assets/constructor.webp" alt="Конструктор модулей в Multogram" width="88%">
</p>

[Как работает конструктор](https://multogram.com/ru/docs/module-builder)

## Частые вопросы

<details>
<summary><b>ИИ не видит Multogram</b></summary>

Откройте программу, войдите в аккаунт и попросите ИИ вызвать `get_access_status`: он скажет, чего не хватает. Если нет и этого инструмента, проверьте путь к `mcp.exe` и перезапустите клиент. Подробнее в [документации](https://multogram.com/ru/docs/mcp/troubleshooting).
</details>

<details>
<summary><b>Работает ли на macOS и Linux?</b></summary>

Программа работает на Windows. ИИ-клиент должен быть запущен на том же компьютере и под тем же пользователем Windows.

Нужны только чаты на Mac или Linux? [Multogram Messenger](https://github.com/multogram-software/multogram-messenger) и там открывает несколько аккаунтов Telegram в одном окне.
</details>

<details>
<summary><b>Может ли Telegram ограничить аккаунты?</b></summary>

Да. Telegram ограничивает аккаунты, которые действуют слишком быстро или пишут тем, кто об этом не просил. Пишите тем, кто ждёт ваших сообщений, ставьте разумные задержки и соблюдайте [правила Telegram](https://telegram.org/tos).
</details>

<details>
<summary><b>Открыт ли код Multogram?</b></summary>

Открыт этот репозиторий: плагин, скиллы и примеры под лицензией MIT. Сама программа и её `mcp.exe` — закрытые, они устанавливаются вместе с Multogram.

Открыт и наш мессенджер: [Multogram Messenger](https://github.com/multogram-software/multogram-messenger).
</details>

## Что внутри

```text
.claude-plugin/       описание плагина и маркетплейса
.mcp.json             запускает mcp.exe из папки Multogram
skills/multogram/     как ИИ работать с Multogram: рецепты, инструменты, подключение
skills/status/        /multogram:status
skills/diagnose/      /multogram:diagnose
examples/             настройки для других клиентов
```

Нашли ошибку? [Создайте issue](https://github.com/multogram-software/multogram-mcp/issues). Не публикуйте номера телефонов, файлы сессий и пароли прокси.

---

<p align="center">
  <a href="https://multogram.com/a5KWtFY">Сайт</a> ·
  <a href="https://multogram.com/5SUgaV7">Документация</a> ·
  <a href="https://multogram.com/Lia62EH">Тарифы</a>
</p>

<p align="center"><sub>Multogram не связан с Telegram, не одобрен и не сертифицирован им.</sub></p>
