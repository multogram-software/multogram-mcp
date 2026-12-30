---
name: status
description: Short read-only report on Multogram - accounts, proxies, tasks and what needs attention.
disable-model-invocation: true
---

Give a short report on the user's Multogram. Read only and change nothing.

1. Call `get_access_status`. If access is not granted, pass on its guidance and stop.
2. Call `app_overview`.
3. If any tasks failed or stopped, read them with `tasks_get` and the end of their log with `tasks_logs`.

Answer in this order and skip empty parts:

- what needs attention, with the cause and one suggested next step for each item;
- tasks: running, scheduled, and how the latest ones ended;
- accounts and proxies: counts by status.

Name statuses as Multogram shows them. Keep it under 15 lines. Reply in the user's language.
