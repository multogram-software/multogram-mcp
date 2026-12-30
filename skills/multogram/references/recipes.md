# Recipes

Each recipe is a chain of calls. The tools' own answers name the next step when something is missing.

## Add accounts from a folder

For accounts the user already has as `<phone>.session` + `<phone>.json` pairs. Available on every plan.

1. `get_guide(topic="accounts")`
2. `accounts_add` with the absolute folder path. Report what was skipped and why.
3. `proxies_list`. If there are live proxies, `accounts_assign_proxies` gives one to each account and keeps those already assigned.
4. `accounts_check`. The rest of a large batch continues in the background: follow it with `events_since` or `accounts_list`.
5. Finish with the number of accounts that work and the reasons for the others.

A call takes up to 100 accounts on Free, 250 on Pro and 500 on Max. Split larger folders. `tdata` is not imported directly: Multogram's Converter turns it into session files.

## Sign in to an account by phone

1. `accounts_authorize(method="manual", phone=...)` opens the window in Multogram.
2. The user types the login code there, never in the chat.
3. `dialog_wait` tells how it ended.

## Add and check proxies

1. `proxies_add` accepts proxies in any common format. Duplicates are skipped.
2. `proxies_check` marks each one live or dead.
3. `accounts_assign_proxies` if the user wants them handed out.
4. Before `proxies_remove`, name the dead proxies and get the user's agreement.

## Prepare and launch a mode

Settings and tasks need Pro or Max.

1. `tasks_modes`: is the mode open, and are its settings filled in?
2. `get_guide(topic="modes")` names the mode's documentation page. Read it with `docs_read`.
3. `settings_get(mode=...)`: which required fields are empty?
4. `settings_update` fills them. The user enters secret fields in Multogram.
5. `tasks_create` with `dry_run: true`. Show the accounts, the settings and any problems it names.
6. After the user agrees, `tasks_create` without `dry_run`.
7. `tasks_wait`, then `tasks_get` and `tasks_logs` for the result.

## Find out why a task failed

`tasks_get` → `tasks_logs` → the accounts or proxies involved → `docs_search` with the words of the error. Name the evidence before suggesting a fix.

## Run an installed module

1. `modules_list` with `include_settings: true` shows the module's form.
2. Agree on the accounts and values with the user.
3. `modules_run`, then follow the task as usual.

## Build a module

Needs Pro or Max.

1. `get_guide(topic="constructor")`
2. `constructor_status`, then `constructor_open` on a new or existing module.
3. The builder's tools appear in your list. `constructor_tools` finds the rest.
4. Read `get_guide(topic="constructor")` again: it now includes the builder's own guide.
5. Build step by step and validate as you go.
6. A test run is real and messages are really sent. Agree on the test account and the target first.
