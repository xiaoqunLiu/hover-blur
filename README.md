# Hover Blur

Blur your notes with one click. Hover over a line to read it. Click again to bring everything back.

That is the whole plugin: no settings, no modes, no per-note rules.

![Demo](assets/demo.gif)

## How it works

1. Click the eye icon in the left ribbon (or run the command **Hover Blur: Toggle blur**).
2. Everything in your workspace is blurred.
3. Move the mouse over a line to reveal just that line. Move away and it blurs again.
4. Click the icon again to show everything.

| Where | What gets revealed on hover |
| --- | --- |
| Editing mode (Live Preview and Source) | The single line under the mouse |
| Reading mode | The paragraph or block under the mouse |
| Other panes (PDF, canvas, sidebars, hover previews) | The whole pane |

The line you are typing on stays blurred unless the mouse is on it, so you can keep writing with someone looking over your shoulder.

## Good to know

- Blur always starts **off** when the app launches. The state is not saved.
- Tab titles and the window title are not blurred.
- A table in editing mode counts as one block: hovering reveals the whole table.
- Pop-out windows follow the main window.
- On touch screens there is no hover; tapping a line reveals it.
- This is a visual cover for screen sharing and public places. It does not encrypt or protect your files.

## Hotkey

No default hotkey is set. Go to **Settings → Hotkeys**, search for `Hover Blur`, and assign one.

## Installation

Once the plugin is accepted into the community list: **Settings → Community plugins → Browse**, search for **Hover Blur**, install, and enable.

Manual install: download `main.js`, `manifest.json` and `styles.css` from the [latest release](../../releases/latest) into `<your vault>/.obsidian/plugins/hover-blur/`, then enable the plugin in **Settings → Community plugins**.

## Scope

Hover Blur does one thing and will stay that way. Bug reports are welcome in [Issues](../../issues). Requests for extra modes or per-note settings will most likely be declined; the Privacy Glasses plugin covers those well.

## License

[MIT](LICENSE)
