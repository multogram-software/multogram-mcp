# Setup and connection problems

## What is needed

- Windows, with Multogram installed, open and signed in.
- The AI client runs under the same Windows user as Multogram.
- An internet connection: Multogram's server confirms access.

There is no API key, address or port to enter. MCP works on every plan, including Free.

## The tools are missing

If there is no `get_access_status`, the client did not start the server.

1. Check that the file exists. In PowerShell: `Test-Path "C:\Program Files\Multogram\mcp\mcp.exe"`.
2. If Multogram is installed elsewhere, use `<Multogram folder>/mcp/mcp.exe`. In Claude Code, run `/plugin configure multogram@multogram` and set the path. In other clients, change the path in their MCP settings.
3. In JSON, write the path with forward slashes or double the backslashes.
4. Restart the client.
5. If Multogram was added earlier with `claude mcp add`, remove that entry so the tools do not appear twice: `claude mcp remove multogram`.

If only `get_access_status` and `get_guide` are there, the server works and the app does not grant access. Call `get_access_status` and follow its guidance.

## What `get_access_status` reports

| It says | What to do |
|---|---|
| Multogram is not running | Start Multogram and sign in. The tools appear within a few seconds |
| Multogram is starting or closing | Wait a few seconds |
| No access | Sign in to the Multogram account in the app |
| No device slot | Free a slot in the account on the website |
| Connection rejected, or versions do not match | Use `mcp.exe` from the installed Multogram, or update Multogram |
| No connection to the server | Check the internet, VPN and firewall |

## Error codes

| Code | Meaning |
|---|---|
| `SCOPE_DENIED`, `NOT_ENTITLED` | The plan does not include this action or mode |
| `SETTINGS_INCOMPLETE` | Required fields are empty. Secret ones are filled by the user |
| `ACCOUNTS_MISSING` | No accounts were chosen, or none can be used |
| `BATCH_TOO_LARGE` | Too many items in one call. Split it |
| `CONFLICT` | Something else is running on this task or these accounts |
| `SESSION_LIMIT` | Another AI session holds the plan's place. The user answers in Multogram |
| `RATE_LIMITED`, `BUSY` | Wait, then continue |
| `CONFIRMATION_DENIED` | The user declined. Do not repeat the call |
| `CONFIRMATION_TIMEOUT` | The approval window closed without an answer. Ask the user before trying again |
| `TIMEOUT` | The action may have happened. Repeat with the same `request_id`, or read the state back |
| `APP_ERROR` | A fault in Multogram. Do not repeat the call. Offer `support_ticket` with the incident number |

Documentation: https://multogram.com/en/docs/mcp/troubleshooting
