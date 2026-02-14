# Cursor Assets

- `alexmeub-windows-5.png` (default)
  - Source: https://win98icons.alexmeub.com/icons/png/windows-5.png
  - Usage: default BrowserBox custom cursor via `BBX_CUSTOM_CURSOR`
- `alexmeub-windows-4.png`
  - Source: https://win98icons.alexmeub.com/icons/png/windows-4.png
- `alexmeub-netshow-arrow-2.png`
  - Source: https://win98icons.alexmeub.com/icons/png/netshow_arrow-2.png
- `windows-logo-cursor.svg`
  - Source: https://upload.wikimedia.org/wikipedia/commons/5/5f/Windows_logo_-_2012.svg
  - Usage: fallback/alternate cursor asset

Override at runtime:

```bash
export BBX_CUSTOM_CURSOR="/absolute/path/to/your-cursor.png"
# or
export BBX_DEFAULT_CURSOR="https://example.com/cursor.svg"
```

Notes:
- `BBX_CUSTOM_CURSOR` (file path) takes precedence over `BBX_DEFAULT_CURSOR` (URL) in BrowserBox.
