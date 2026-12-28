# Portfolio de Joris Godard

Portfolio personnel : administration systèmes, réseaux et cybersécurité.

## Technologies

HTML, CSS, JavaScript, Tailwind CSS (CDN) et icônes Lucide.

## Structure

- `index.html` : contenu de la page
- `style.css` : styles personnalisés
- `script.js` : menu mobile, animations, téléchargement du CV
- `Cv.pdf` : CV à ajouter à la racine

## Lancer en local

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000 (sous Windows : `python` à la place de `python3`).

## Limite connue

Le formulaire de contact est une simulation : aucun message n'est envoyé.

## Mise en ligne sur GitHub

1. Sur https://github.com/new, créer un dépôt `Portfolio`, **Public**, sans README, .gitignore ni licence.
2. Dans ce dossier :

```bash
git init
git add .
git commit -m "Première version du portfolio"
git branch -M main
git remote add origin https://github.com/Ch3rch3ur/Portfolio.git
git push -u origin main
```

3. Dans le dépôt : **Settings > Pages > Deploy from a branch**, choisir `main` et `/ (root)`, puis **Save**.
4. Après quelques minutes, le site est disponible sur https://ch3rch3ur.github.io/Portfolio/

## Mettre à jour

```bash
git add .
git commit -m "Description de la modification"
git push
```
