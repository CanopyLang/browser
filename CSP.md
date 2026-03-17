# Content Security Policy (CSP) Compatibility

## Summary

Canopy applications are **fully compatible with strict CSP policies**. No `unsafe-inline`, `unsafe-eval`, or other unsafe directives are required.

## Recommended CSP Policy

```
default-src 'self';
script-src 'self';
style-src 'self';
img-src 'self' data:;
connect-src 'self';
form-action 'self';
base-uri 'self';
frame-ancestors 'none';
```

Adjust `connect-src` for your API domains and `img-src` for external image sources.

## How Canopy Stays CSP-Safe

### No `eval()` or `new Function()`

The Canopy runtime and virtual-dom never use dynamic code evaluation. All compiled output is static JavaScript.

### No `innerHTML`

The virtual-dom system blocks `innerHTML` assignments. The `noInnerHtmlOrFormAction()` function in `virtual-dom.js` rewrites any attempt to set `innerHTML`, `formAction`, or `srcdoc` properties to safe `data-*` attributes instead.

### Styles Use CSSOM APIs

`Html.Attributes.style` sets styles via the CSSOM property API (`element.style[key] = value` and `setProperty()` for CSS custom properties). No inline `style` attribute strings are generated, so `style-src 'unsafe-inline'` is **not required**.

Scoped CSS uses `CSSStyleSheet.insertRule()` — again, no `<style>` tags or inline styles.

### Events Use `addEventListener`

All event handlers are attached via `addEventListener()`. No inline `onclick=` or other `on*=` attributes are generated.

### JavaScript URI Protection

The virtual-dom rejects `javascript:` and `data:text/html` URIs in attribute values, providing defense-in-depth even if CSP is misconfigured. The check is case-insensitive and handles obfuscation like whitespace insertion (`j a v a s c r i p t :`).

### Prototype Pollution Protection

Properties named `__proto__`, `constructor`, or `prototype` are blocked from being set on DOM nodes.

## Adjustments for Common Scenarios

### External API Calls

If your app fetches from external APIs:

```
connect-src 'self' https://api.example.com;
```

### WebSocket Connections (Debug/TimeTravel)

The debug package uses WebSocket connections:

```
connect-src 'self' ws://localhost:8765;
```

Only needed in development.

### External Images / Fonts

```
img-src 'self' https://images.example.com data:;
font-src 'self' https://fonts.gstatic.com;
```

### Web Workers

If using the `canopy/web-worker` package:

```
worker-src 'self' blob:;
```

## Nonce/Hash Strategies

Since Canopy generates no inline scripts or styles, nonce-based CSP is straightforward:

1. Add a nonce to your `<script>` tag loading the compiled Canopy app
2. No additional nonces needed for runtime-generated content

```html
<script nonce="abc123" src="/app.js"></script>
```

```
script-src 'nonce-abc123';
```

## Verification

To verify CSP compliance for your specific app:

1. Set your CSP header in report-only mode first:
   ```
   Content-Security-Policy-Report-Only: <your policy>; report-uri /csp-reports
   ```

2. Exercise all features of your application

3. Check for CSP violation reports — there should be none from Canopy-generated code

4. Once verified, switch to enforcement mode:
   ```
   Content-Security-Policy: <your policy>
   ```
