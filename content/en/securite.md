---
title: "How this site is secured"
slug: "security"
description: "This site's security measures, and how far along they are."
---
This site is a running project: each measure is added as my programme progresses, and this page states honestly where I stand.

| Measure | Why | Status |
|---|---|---|
| Static site (Hugo), no database or CMS | Nothing runs server-side, minimal attack surface | ✅ |
| No third-party resources: no external fonts, scripts or trackers | No data leaks to third parties, no dependency | ✅ |
| Local scripts and styles with SRI hashes | A tampered file is rejected by the browser | ✅ |
| Security headers: strict CSP, HSTS, `nosniff`, `frame-ancestors 'none'`, Permissions-Policy | Blocks script injection, clickjacking and HTTP downgrade | ⏳ at deployment |
| Hosted in France (OVHcloud VPS), hardened server | Sovereignty and control of the whole chain | ⏳ |
| .fr domain with DNSSEC and a CAA record | Prevents DNS spoofing and unauthorised certificates | ⏳ |
| TLS 1.3 only, Let's Encrypt certificate | Modern encryption | ⏳ |
| Signed commits, protected main branch, deployment through hardened GitHub Actions (SHA-pinned actions, least privilege, dedicated SSH key) | Every publication is traceable, nothing ships unsigned or unchecked | ⏳ |
| Hybrid post-quantum TLS (X25519MLKEM768) | Protects against "harvest now, decrypt later" | ⏳ phase 2 |
| Watch pipeline hardened against prompt injection | Malicious content in a source cannot steer the summary | ⏳ |

The source code is public on [GitHub](https://github.com/schtroumpfettx). Found a flaw? Contact me: see `/.well-known/security.txt`.
