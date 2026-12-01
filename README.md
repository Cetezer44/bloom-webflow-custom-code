# BLOOM – code personnalisé Webflow

Scripts du site BLOOM (Webflow, export vers Ionos), servis par jsDelivr pour ne plus dépendre de la limite de 15 scripts enregistrés par site dans Webflow.

## Structure
- `src/head/` : scripts chargés dans le `<head>` (styles injectés, langue, logo, ancres…).
- `src/foot/` : scripts chargés en fin de `<body>` (menu mobile, slider Plateforme mobile, modale contact, fond du body…).
- Les fichiers sont concaténés dans l'ordre alphabétique (préfixe numérique) par `build.sh`.
- `dist/bloom-head.js` et `dist/bloom-foot.js` : fichiers générés, appelés par Webflow.
- `*.src.js.txt` : versions lisibles (non minifiées) de certains scripts, pour référence.

## Mettre à jour
1. Modifier ou ajouter un fichier dans `src/head` ou `src/foot`.
2. Lancer `./build.sh` (affiche le hash SRI de chaque fichier).
3. Commit + push.
4. Dans Webflow, mettre à jour le script hébergé avec la nouvelle URL jsDelivr épinglée sur le commit et le nouveau hash SRI, puis publier.

URL jsDelivr (toujours épingler un commit ou un tag, jamais `@main`, sinon le hash SRI ne correspond plus quand le cache change) :

```
https://cdn.jsdelivr.net/gh/Cetezer44/bloom-webflow-custom-code@<commit>/dist/bloom-head.js
https://cdn.jsdelivr.net/gh/Cetezer44/bloom-webflow-custom-code@<commit>/dist/bloom-foot.js
```

Le code des pages d'accueil (pissenlit du hero, slider « Nos solutions », modale de contact dans l'embed) reste dans Webflow (code de page et embed HTML).
