# Tools

44 tools. The live list depends on the plan and the installed version, so trust it over this page.

**Approval** shows when Multogram asks the user:

- **session**: the first time in the agent's session, if the user picks "Allow for this session";
- **always**: every time;
- **no**: never.

## Always available

These two answer even when Multogram is closed.

| Tool | What it does |
|---|---|
| `get_access_status` | Whether Multogram is running and signed in, what the plan opens, what to do if there is no access |
| `get_guide` | The app's built-in guide for the agent, by topic |

## Every plan, Free included

| Tool | Approval | What it does |
|---|---|---|
| `app_overview` | no | Plan, modes, accounts, proxies, tasks and known problems in one call |
| `docs_search`, `docs_read` | no | Search the documentation and read a page |
| `tasks_modes` | no | Modes: what each does, whether it is open, whether its settings are filled in |
| `tasks_list`, `tasks_get` | no | The task list and one task with its latest run |
| `tasks_logs`, `tasks_wait` | no | A task's log, and waiting for a task to finish or change |
| `events_since` | no | What changed since the last look |
| `accounts_list`, `proxies_list` | no | Accounts and proxies with filters and summaries |
| `templates_list`, `templates_get` | no | Message templates |
| `settings_get` | no | A mode's settings and presets, with empty required fields marked |
| `interface_get_state`, `interface_switch_tab` | no | What is open in the window, and opening a section |
| `interface_notify` | no | A short notice in the window, marked as coming from the agent |
| `accounts_authorize`, `dialog_wait` | no | Open the Add Account window and wait for the user to finish |
| `support_ticket` | no | Open the support form with a prepared text. The user sends it |
| `accounts_add` | session | Add accounts from a folder of `.session` + `.json` pairs, from files or a list |
| `accounts_check` | session | Sign in to accounts and refresh their status |
| `accounts_assign_proxies` | session | Give accounts live proxies |
| `accounts_update` | session | Change an account row's name or proxy |
| `accounts_remove` | always | Remove accounts from the table. Session files stay on disk |
| `proxies_add`, `proxies_check` | session | Add proxies and check which are live |
| `proxies_remove` | always | Remove proxies |
| `templates_create` | session | Create a message template |

## Pro and Max

| Tool | Approval | What it does |
|---|---|---|
| `settings_update` | session | Fill in a mode's settings. Secret fields are left to the user |
| `presets_save`, `presets_apply` | session | Save settings as a preset and apply one |
| `tasks_create` | always | Create and start a task. With `dry_run: true` it only shows what would run and asks nothing |
| `tasks_start`, `tasks_remove` | always | Start or resume a task, remove a task |
| `tasks_stop` | no | Pause or stop a task |
| `modules_list` | no | Installed modules and their forms |
| `modules_run` | always | Run a module as a task |
| `constructor_status`, `constructor_open`, `constructor_tools` | no | The Modules Constructor. While it is open, its own tools join the list; test runs and removals ask once per session |

## Max

| Tool | Approval | What it does |
|---|---|---|
| `accounts_bulk` | always | One action on many accounts: check, limits, taking proxies away |

## Limits

| | Free | Pro | Max |
|---|:---:|:---:|:---:|
| AI sessions working at once | 1 | 2 | 4 |
| Calls per minute, per session | 20 | 60 | 120 |
| Accounts or proxies in one call | 100 | 250 | 500 |

Source: https://multogram.com/en/docs/mcp/capabilities
