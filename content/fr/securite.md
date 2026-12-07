---
title: "Comment ce site est sécurisé"
description: "Les mesures de sécurité de ce site, et leur état d'avancement."
---
Ce site est un projet fil rouge : chaque mesure est ajoutée au fil de mon programme, et cette page dit honnêtement où j'en suis.

| Mesure | Pourquoi | État |
|---|---|---|
| Site statique (Hugo), sans base de données ni CMS | Rien à exécuter côté serveur, surface d'attaque minimale | ✅ |
| Aucune ressource tierce : ni police, ni script, ni traceur externe | Pas de fuite de données vers des tiers, pas de dépendance | ✅ |
| Scripts et styles locaux avec empreinte SRI | Un fichier modifié est refusé par le navigateur | ✅ |
| En-têtes de sécurité : CSP stricte, HSTS, `nosniff`, `frame-ancestors 'none'`, Permissions-Policy | Bloque l'injection de script, le détournement de clic et le déclassement en HTTP | ⏳ au déploiement |
| Hébergement en France (VPS OVHcloud), serveur durci | Souveraineté et maîtrise de toute la chaîne | ⏳ |
| Domaine .fr avec DNSSEC et enregistrement CAA | Empêche l'usurpation DNS et l'émission de certificats non autorisés | ⏳ |
| TLS 1.3 uniquement, certificat Let's Encrypt | Chiffrement moderne | ⏳ |
| Commits signés, branche principale protégée, déploiement par GitHub Actions durci (actions épinglées par SHA, permissions minimales, clé SSH dédiée) | On sait qui a publié quoi, rien ne part sans signature ni contrôle | ⏳ |
| TLS hybride post-quantique (X25519MLKEM768) | Protège contre « collecter maintenant, déchiffrer plus tard » | ⏳ phase 2 |
| Pipeline de veille protégé contre l'injection de prompt | Un contenu malveillant dans une source ne peut pas piloter le résumé | ⏳ |

Le code source est public sur [GitHub](https://github.com/schtroumpfettx). Une faille ? Écrivez-moi : voir `/.well-known/security.txt`.
