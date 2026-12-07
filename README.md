# schtroumpfettx.fr

Site personnel bilingue (FR/EN) de **schtroumpfettx** : cybersécurité, IA de confiance, cryptographie post-quantique et souveraineté. Site statique [Hugo](https://gohugo.io), thème maison, **zéro ressource tierce** (pas de police, script ou traceur externe), pensé pour un hébergement en France (VPS OVHcloud).

## Démarrer sur Mac

```sh
brew install hugo git            # Hugo extended ≥ 0.146
cd site-schtroumpfettx
hugo server --buildFuture        # http://localhost:1313 , rechargement à chaud
```

`--buildFuture` affiche aussi l'article de bienvenue daté du 30 novembre 2026.

## Écrire

```sh
hugo new content fr/veille/2026-12-01.md          # modèle veille (≤ 15 min de lecture)
hugo new content fr/conferences/ma-conf.md        # modèle compte rendu en 5 parties
hugo new content fr/articles/mon-article.md
```

La version anglaise porte **le même nom de fichier** dans `content/en/…` : Hugo relie les deux et le bouton FR/EN bascule directement vers la traduction. Pour une URL anglaise différente, ajoute `slug:` dans l'en-tête. Les brouillons (`draft: true`) ne sont jamais publiés.

## Arborescence

| Dossier | Contenu |
|---|---|
| `content/fr`, `content/en` | Pages et articles, une langue par dossier |
| `layouts/` | Gabarits HTML (accueil, listes, article, en-tête, pied de page) |
| `assets/css/main.css` | DA « Opération furtive » (anthracite, accent rose unique), sombre par défaut, mode jour en option |
| `assets/js/` | Bouton nuit / jour (aucun cookie, localStorage seulement) |
| `static/img/` | Licorne M1 (visière, optiques roses, réticule) : logo, badge, lockups |
| `static/.well-known/security.txt` | Contact de signalement de failles (RFC 9116) |
| `archetypes/` | Modèles veille, conférence, article |
| `deploy/` | Configuration Nginx durcie et zone DNS d'exemple |

## Sécurité déjà en place

- Site statique, Markdown sans HTML brut (`unsafe = false`).
- CSS et JS locaux avec empreinte **SRI** ; aucun `style=` ni script en ligne, donc compatible avec une **CSP stricte** (`default-src 'none'; script-src 'self'; style-src 'self'`). Vérifié dans Chromium : aucune violation.
- Pas de cookie, pas de mesure d'audience, polices système (Inter et JetBrains Mono si installées, sinon police du système).
- `deploy/nginx-schtroumpfettx.conf` : TLS 1.3 seul, HSTS, CSP, `nosniff`, `frame-ancestors 'none'`, Permissions-Policy, COOP/CORP, et la ligne TLS hybride post-quantique `X25519MLKEM768` prête pour la phase 2.

## À faire avant la mise en ligne

1. Réserver **schtroumpfettx.fr** (fil « Mettre en place les outils du programme »).
2. Créer les adresses `contact@` et `security@` utilisées dans les mentions légales et `security.txt`.
3. Créer le VPS OVHcloud, installer Nginx et certbot, copier `deploy/nginx-schtroumpfettx.conf`, puis `hugo --gc --minify` et envoyer `public/` dans `/var/www/schtroumpfettx`.
4. Zone DNS (`deploy/dns-zone-exemple.txt`) avec CAA, puis activer **DNSSEC**.
5. Pousser le dépôt sur GitHub (commits signés, ruleset `protection-main`) ; déploiement en S5 par GitHub Actions durci : actions épinglées par SHA, permissions minimales, clé SSH de déploiement dédiée.
6. Vérifier sur [Mozilla HTTP Observatory](https://developer.mozilla.org/fr/observatory) et l'outil TLS de l'ANSSI / testssl.sh.

## Licences

Code : Apache 2.0 (fichier `LICENSE`). Contenus du dossier `content/` (articles, veille) : CC BY-SA 4.0.
