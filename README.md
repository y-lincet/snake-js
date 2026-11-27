# 🐍 Snake - Jeu du Serpent

Jeu classique du **Snake** développé en JavaScript natif (Vanilla JS) et **HTML5 Canvas**.

## ✨ Fonctionnalités

- **Déplacement sur grille** : terrain de 900 × 600 px découpé en cases de 30 px.
- **Croissance et score** : chaque pomme mangée allonge le serpent et incrémente le score affiché en arrière-plan.
- **Placement intelligent** : les nouvelles pommes ne peuvent jamais apparaître sur le corps du serpent.
- **Détection de collisions** : fin de partie automatique en cas de choc contre un mur ou contre soi-même.
- **Relance rapide** : redémarrage instantané de la partie via la touche `Espace`.

## 🕹️ Commandes

| Touche | Action |
| :--- | :--- |
| `⬆️` `⬇️` `⬅️` `➡️` | Changer la direction du serpent |
| `Espace` | Relancer une partie |

## 🗂️ Structure du projet

```
snake/
├── index.html
├── script.js
└── README.md
```

## 🚀 Lancer le jeu

- **En local** : ouvrer simplement `index.html` dans le navigateur web

## 🛠️ Technologies utilisées

- **HTML5** (`<canvas>`)
- **JavaScript** (constructeurs `Snake` et `Apple`, gestion des événements clavier)
