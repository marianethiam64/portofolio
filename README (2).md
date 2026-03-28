# 🌍 Portfolio — Mariane Thiam
### Géomatique & Développement Web — Université Iba Der Thiam de Thiès

> *"La cartographie est le langage universel de notre planète."*

Portfolio statique — **Technologie Web 1 · L2 Géomatique · UFR Sciences de l'Ingénieur**

---

## ✨ Fonctionnalités

| Catégorie | Détail |
|---|---|
| 🎨 **Thème** | Dark / Light mode, sauvegardé dans `localStorage` |
| 🌐 **Bilingue** | FR / EN complet, langue du navigateur détectée automatiquement |
| ⌨️ **Hero** | Texte machine à écrire, avatar 140×140 (visage visible), panneau droit |
| 🗂️ **Projets** | Filtres catégorie + **recherche textuelle** en temps réel |
| 📄 **Cartes** | Bouton **Voir**, **Télécharger** (doré) et **Imprimer** (fenêtre dédiée) |
| 📊 **Compétences** | Barres animées au scroll + pourcentage animé |
| ✅ **Formulaire** | Validation JS complète et bilingue (nom 2–60 car., email regex, message 20–1000 car.) + compteur temps réel + états valid/invalid visuels |
| 🎉 **Succès** | Confetti après envoi du formulaire |
| 🖼️ **Galerie** | Modale avec navigation clavier ←→ Echap |
| 📸 **Carrousel** | Auto-scroll toutes les 4s, indicateurs cliquables |
| 📈 **Statistiques** | Compteurs animés à l'entrée dans le viewport |
| 📏 **Progression** | Barre de lecture en haut de page |
| 🔗 **Partage** | Copie du lien avec toast de confirmation |
| 📖 **Mode lecture** | Bouton flottant — police agrandie et interligne augmenté |
| 🎁 **Surprise** | Modal de présentation animée |
| 📱 **Responsive** | Mobile, tablette, desktop |
| ♿ **Accessibilité** | aria-*, navigation clavier, rôles ARIA |
| 🖱️ **Curseur** | Point + anneau animés (desktop) |
| 🖨️ **Impression** | `@media print` optimisé |

---

## 🗂️ Fichiers

```
portfolio/
├── index.html     → Structure HTML sémantique
├── style.css      → Styles (vars, dark mode, responsive) — 639 lignes
├── app.js         → JavaScript ES6+ (toute la logique) — 1061 lignes
├── cv.pdf         → CV téléchargeable (à remplacer)
├── images/
│   ├── photo.jpeg → Photo de profil (affichée top center)
│   ├── Logo.jpg   → Logo université
│   ├── photo1.png → Carrousel
│   ├── photo2.png
│   └── img1–6.png → Galerie projets
└── README.md
```

---

## 🚀 Lancer

```bash
git clone https://github.com/marianethiam64/portfolio.git
cd portfolio
# Ouvrir index.html dans le navigateur
# Ou utiliser Live Server (VS Code)
```

---

## ✅ Règles de validation du formulaire

| Champ | Règle |
|---|---|
| **Nom** | Obligatoire · 2 à 60 caractères |
| **Email** | Obligatoire · Regex `/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/` · Domaine valide |
| **Message** | Obligatoire · 20 à 1000 caractères · Compteur temps réel |

Messages d'erreur traduits en **FR et EN** depuis `i18n[lang].contact.errors`.

---

## ➕ Ajouter un projet

Dans `app.js`, ajouter un objet dans `projects[]` :

```javascript
{
  id: 9,
  title: "Titre",
  description: "Description courte.",
  image: "https://url.jpg",   // ou null
  images: [],                  // galerie (vide si aucune)
  technologies: ["HTML","CSS"],
  category: "web",             // "web" | "sig" | "data"
  link: "https://github.com/…",
  document: null               // URL rapport PDF ou null
}
```

---

## 👤 Auteure

**Mariane Thiam** · L2 Géomatique · Université Iba Der Thiam de Thiès  
[contact@monportfolio.sn](mailto:contact@monportfolio.sn) · [GitHub](https://github.com/marianethiam64) · [LinkedIn](https://linkedin.com/in/mariane-thiam)

© 2025 Mariane Thiam — Projet académique · Technologie Web 1