# Architecture and trust boundaries

Steward OS is a static React application deployable to GitHub Pages. Hash-based routing prevents server-route 404s, and Vite's relative base supports repository subpaths.

```text
GitHub Pages (untrusted static client)
  ├── Firebase Authentication (identity/session)
  ├── Firestore rules (principal + role/module authorization)
  ├── Storage rules (private media, size/type/ownership checks)
  └── Apps Script /exec (optional public health check; trusted mutations need a server-held secret)
```

Every Firestore record contains `principalId`. Principal ownership is not inferred from a browser-supplied ID: rules compare the authenticated UID or an active access document. Specialist access is module-specific. Audit records are append-only.

Production health data is never placed in localStorage. Firebase Auth owns session persistence; Firestore and Storage own records. Demo data is synthetic and held in React memory, so refreshing resets it. Private images are retrieved as authenticated blobs and object URLs are revoked.

The current client collections are nested under `principals/{principalId}`. To onboard another principal, create a new principal profile and access documents; no collection redesign is required.
