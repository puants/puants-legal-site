# Smelly Kid — Legal site

Site statique servant les documents légaux de l'application mobile **Smelly Kid** :

- [Conditions d'utilisation](https://smellykid.puants.games/terms)
- [Politique de confidentialité](https://smellykid.puants.games/privacy)
- [Suppression du compte](https://smellykid.puants.games/delete-account)

## Stack

- Bun + un mini-serveur HTTP (`server.ts`)
- HTML/CSS statique dans `public/`
- Déployé sur Railway

## Développement local

```bash
bun install
bun run dev    # http://localhost:3000
```

## Déploiement

Auto-déployé sur Railway via `railway.json`. Le service écoute sur `process.env.PORT`.

Healthcheck : `GET /healthz` → `200 ok`.
