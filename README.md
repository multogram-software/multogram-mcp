<p align="center">
  <img src="assets/banner.webp" alt="Multogram for Claude Code and other AI clients" width="100%">
</p>

<p align="center">
  <a href="https://code.claude.com/docs/en/plugins"><img src="https://img.shields.io/badge/Claude_Code-plugin-A855F7" alt="Claude Code plugin"></a>
  <a href="https://modelcontextprotocol.io"><img src="https://img.shields.io/badge/MCP-44_tools-E119DC" alt="MCP: 44 tools"></a>
  <img src="https://img.shields.io/badge/Windows-desktop-555" alt="Windows">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-555" alt="MIT license"></a>
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#what-you-can-ask">What you can ask</a> ·
  <a href="#you-stay-in-control">Control</a> ·
  <a href="#other-ai-clients">Cursor, VS Code, Codex</a> ·
  <a href="skills/multogram/references/tools.md">All tools</a> ·
  <a href="README.ru.md">Русский</a>
</p>

# Multogram MCP

**Manage many Telegram accounts by asking.** Say "which accounts stopped working?" and your AI looks at the real accounts, proxies, tasks and logs, then tells you what is wrong and what to do.

[Multogram](https://multogram.com/a5KWtFY) is a Windows app that runs many Telegram accounts from one window. This repository is its MCP plugin: it connects the app to Claude Code, Claude Desktop, Cursor, VS Code, Codex and other MCP clients.

- **No API keys.** The connection runs on your own computer and finds the open app by itself.
- **Works on the Free plan.** Paid plans add launching tasks and building modules.
- **Changes wait for you.** Multogram shows what the AI is about to do, and you allow or decline it.

## Install

**1. Get Multogram.** [Download it](https://multogram.com/fdzR3w8), install it and sign in. The [installation guide](https://multogram.com/en/docs/install) has the details.

**2. Add the plugin.** In Claude Code, run these one after another:

```text
/plugin marketplace add multogram-software/multogram-mcp
```

```text
/plugin install multogram@multogram
```

**3. Restart Claude Code and ask:**

> Is Multogram connected? Give me a short overview.

Claude Code may say that one option is not set. That is the path to `mcp.exe`, and the default already works. Installed Multogram in another folder? Run `/plugin configure multogram@multogram` and choose `mcp\mcp.exe` in that folder.

Using another client? See [Cursor, VS Code, Codex and Claude Desktop](#other-ai-clients).

## What you can ask

| You say | What happens |
|---|---|
| *Which accounts need attention?* | Groups accounts by status and explains what each status means |
| *Why did last night's task stop?* | Reads the task and its log, looks the error up in the docs, names the cause |
| *Add the accounts from D:\Sessions and check them* | Imports your session files, says what was skipped, checks which accounts work |
| *Add these proxies and give each account its own* | Adds and checks the proxies, then assigns only the live ones |
| *What would this task do if I started it?* | Does a dry run: accounts, settings and anything missing. Nothing starts |
| *Build a module that saves unread messages to a file* | Opens the visual constructor and builds the scenario step by step |

The first four work on Free. Tasks and modules need [Pro or Max](https://multogram.com/Lia62EH): the code `GITHUB` takes 10% off.

Two shortcuts for Claude Code:

| Command | Result |
|---|---|
| `/multogram:status` | A short report: what needs attention, tasks, accounts, proxies |
| `/multogram:diagnose <task>` | Why a task failed, with the log line that shows it |

<p align="center">
  <img src="assets/accounts.webp" alt="Accounts in Multogram" width="88%">
</p>

## You stay in control

The AI works with your real accounts, so Multogram itself asks you before changes. This does not depend on your AI client's settings.

| The AI wants to | Multogram asks you |
|---|---|
| Read accounts, tasks, logs or docs | Never |
| Add or check accounts and proxies, change settings | Once per session, if you allow it |
| Start a task, run a module, remove something | Every time |
| Pause or stop a task | Never |

**What the AI cannot see:** session files, passwords, proxy passwords, API keys and login codes. You type those in Multogram yourself.

What the AI does read, such as account names, phone numbers and logs, goes to the AI client you connected. Its privacy terms apply to that data.

## Other AI clients

Every client starts the same program and needs no arguments: `C:\Program Files\Multogram\mcp\mcp.exe`

<details>
<summary><b>Claude Desktop</b></summary>

Settings → Developer → Edit Config:

```json
{
  "mcpServers": {
    "multogram": { "command": "C:/Program Files/Multogram/mcp/mcp.exe" }
  }
}
```
</details>

<details>
<summary><b>Cursor</b></summary>

`~/.cursor/mcp.json` for all projects, or `.cursor/mcp.json` in one:

```json
{
  "mcpServers": {
    "multogram": { "command": "C:/Program Files/Multogram/mcp/mcp.exe" }
  }
}
```
</details>

<details>
<summary><b>VS Code</b></summary>

`.vscode/mcp.json`:

```json
{
  "servers": {
    "multogram": { "type": "stdio", "command": "C:/Program Files/Multogram/mcp/mcp.exe" }
  }
}
```
</details>

<details>
<summary><b>Codex</b></summary>

`~/.codex/config.toml`:

```toml
[mcp_servers.multogram]
command = "C:/Program Files/Multogram/mcp/mcp.exe"
```

To add the skill, copy the [`skills/multogram`](skills/multogram) folder to `~/.agents/skills/`.
</details>

<details>
<summary><b>Claude Code without the plugin</b></summary>

```bash
claude mcp add multogram -- "C:\Program Files\Multogram\mcp\mcp.exe"
```

This gives you the tools without the skill and the two commands.
</details>

Ready-made files are in [`examples`](examples).

## Build your own automation

Multogram has a visual constructor for modules: you connect actions into a scenario and run it on the accounts you choose. With Pro or Max, the AI can build one from your description while you watch it appear on the canvas.

<p align="center">
  <img src="assets/constructor.webp" alt="Modules Constructor in Multogram" width="88%">
</p>

[How the constructor works](https://multogram.com/en/docs/module-builder)

## FAQ

<details>
<summary><b>The AI does not see Multogram</b></summary>

Open Multogram, sign in, and ask the AI to call `get_access_status`. It says exactly what is missing. If that tool is not there either, check the path to `mcp.exe` and restart the client. More in [setup and connection problems](skills/multogram/references/setup.md).
</details>

<details>
<summary><b>Does it work on macOS or Linux?</b></summary>

The app runs on Windows. The AI client has to run on the same computer, under the same Windows user.

Just need your chats on a Mac or Linux? [Multogram Messenger](https://github.com/multogram-software/multogram-messenger) opens several Telegram accounts in one window there too.
</details>

<details>
<summary><b>Can Telegram restrict my accounts?</b></summary>

Yes. Telegram limits accounts that act too fast or write to people who did not ask for it. Message people who expect to hear from you, keep the delays reasonable and follow [Telegram's terms](https://telegram.org/tos).
</details>

<details>
<summary><b>Is Multogram open source?</b></summary>

This repository is: the plugin, the skills and the examples are under MIT. The Multogram app and its `mcp.exe` are proprietary and come with the app.

Our messenger is open too: see [Multogram Messenger](https://github.com/multogram-software/multogram-messenger).
</details>

## What's inside

```text
.claude-plugin/       plugin and marketplace manifests
.mcp.json             starts mcp.exe from your Multogram folder
skills/multogram/     how the AI should work with Multogram, recipes, tools, setup
skills/status/        /multogram:status
skills/diagnose/      /multogram:diagnose
examples/             configs for other clients
```

Found a mistake or missing a recipe? [Open an issue](https://github.com/multogram-software/multogram-mcp/issues). Please leave out phone numbers, session files and proxy passwords.

---

<p align="center">
  <a href="https://multogram.com/a5KWtFY">Website</a> ·
  <a href="https://multogram.com/5SUgaV7">Documentation</a> ·
  <a href="https://multogram.com/Lia62EH">Plans</a>
</p>

<p align="center"><sub>Multogram is not affiliated with, endorsed or certified by Telegram.</sub></p>
