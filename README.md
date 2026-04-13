# Portfolio Finance — Mamadou Souleymane Diop

## Déployer sur GitHub Pages

### Étape 1 — Prépare ton repo GitHub

1. Va sur **github.com** → clique **New repository**
2. Nom du repo : `mon-portfolio` (ou ce que tu veux)
3. **Public** (obligatoire pour GitHub Pages gratuit)
4. Ne coche rien d'autre → **Create repository**

### Étape 2 — Installe et lance en local

Ouvre ton terminal dans ce dossier et tape :

```bash
npm install
npm run dev
```

Ouvre `http://localhost:5173/mon-portfolio/` pour vérifier que tout marche.

### Étape 3 — Configure le nom de ton repo

**IMPORTANT** : Si ton repo ne s'appelle pas `mon-portfolio`, ouvre `vite.config.js` et change la ligne :

```js
base: '/mon-portfolio/',
```

Par le vrai nom de ton repo :

```js
base: '/nom-de-ton-repo/',
```

### Étape 4 — Push sur GitHub

```bash
git init
git add .
git commit -m "Portfolio finance"
git branch -M main
git remote add origin https://github.com/TON-USERNAME/mon-portfolio.git
git push -u origin main
```

### Étape 5 — Déploie sur GitHub Pages

```bash
npm run deploy
```

Cette commande build le projet et le publie sur la branche `gh-pages`.

### Étape 6 — Active GitHub Pages

1. Va sur ton repo GitHub → **Settings** → **Pages**
2. Source : **Deploy from a branch**
3. Branch : **gh-pages** → dossier **/ (root)**
4. Clique **Save**
5. Attends 1-2 minutes

### Ton site est live !

URL : `https://TON-USERNAME.github.io/mon-portfolio/`

---

## Mettre à jour le site

Modifie `src/App.jsx`, puis :

```bash
npm run deploy
```

C'est tout. Le site se met à jour en 1-2 minutes.
