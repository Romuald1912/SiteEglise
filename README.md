# Site Web d'Église Moderne

Un site web moderne et responsive pour une église, inspiré du modèle "Salvation" de Webinane, développé en HTML5, CSS3 et Bootstrap.

## 🎯 Fonctionnalités

### Sections principales
- **Page d'accueil** : Bannière pleine largeur avec message de bienvenue et appel à l'action
- **À propos** : Présentation de l'église, sa mission et son histoire
- **Sermons** : Liste des sermons récents avec options audio/vidéo et transcriptions
- **Événements** : Calendrier interactif avec inscriptions en ligne
- **Ministères** : Description des différents ministères et leurs activités
- **Dons** : Système de dons en ligne sécurisé avec suivi des contributions
- **Blog** : Espace pour articles, témoignages et actualités
- **Contact** : Formulaire de contact avec carte interactive
- **Footer** : Informations de contact, réseaux sociaux et mentions légales

### Caractéristiques techniques
- ✅ Design responsive (desktop, tablette, mobile)
- ✅ Navigation fluide et intuitive
- ✅ Palette de couleurs apaisantes
- ✅ Typographie moderne et lisible
- ✅ Optimisé SEO
- ✅ Animations et interactions JavaScript
- ✅ Mode sombre optionnel
- ✅ Accessibilité améliorée

## 🚀 Installation

1. **Cloner ou télécharger** le projet
2. **Ouvrir** le fichier `index.html` dans votre navigateur
3. **Ou** utiliser un serveur local pour un meilleur rendu

### Serveur local recommandé
```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (si vous avez http-server installé)
npx http-server

# Avec PHP
php -S localhost:8000
```

Puis ouvrir `http://localhost:8000` dans votre navigateur.

## 📁 Structure du projet

```
SiteEglise/
├── index.html          # Page principale
├── css/
│   └── style.css       # Styles personnalisés
├── js/
│   └── script.js       # Interactions JavaScript
└── README.md           # Documentation
```

## 🎨 Personnalisation

### Couleurs
Les couleurs principales sont définies dans `css/style.css` :

```css
:root {
    --primary-color: #6b7c93;    /* Couleur principale */
    --secondary-color: #8e9aaf;  /* Couleur secondaire */
    --accent-color: #cbc0d3;     /* Couleur d'accent */
    --light-color: #efd3d7;      /* Couleur claire */
    --dark-color: #2c3e50;       /* Couleur sombre */
}
```

### Contenu
- Modifier le contenu dans `index.html`
- Remplacer les images par vos propres images
- Adapter les informations de contact
- Personnaliser les sermons et événements

### Fonctionnalités
- Les interactions sont gérées dans `js/script.js`
- Les styles sont dans `css/style.css`
- Toutes les fonctionnalités sont commentées pour faciliter la modification

## 🔧 Fonctionnalités JavaScript

### Navigation
- Navigation fluide entre les sections
- Changement de style de la navbar au scroll
- Bouton de retour en haut de page

### Formulaires
- Validation des formulaires de contact
- Gestion des dons avec montants prédéfinis
- Inscription aux événements
- Newsletter

### Animations
- Animations au scroll avec Intersection Observer
- Compteurs animés pour les statistiques
- Effets de survol sur les cartes

### Accessibilité
- Navigation au clavier
- Mode sombre
- Gestion des erreurs d'images

## 📱 Responsive Design

Le site est entièrement responsive avec des breakpoints :
- **Desktop** : > 992px
- **Tablette** : 768px - 991px
- **Mobile** : < 767px

## 🌐 Optimisation SEO

- Meta tags optimisés
- Structure HTML sémantique
- Images avec attributs alt
- URLs propres avec ancres
- Contenu structuré

## 🔒 Sécurité

- Validation côté client
- Protection contre les injections XSS
- Formulaires sécurisés
- Redirection sécurisée pour les dons

## 📞 Support

Pour toute question ou modification :
1. Vérifiez la documentation dans le code
2. Consultez les commentaires dans les fichiers
3. Adaptez le code selon vos besoins

## 📄 Licence

Ce projet est libre d'utilisation pour les églises et organisations religieuses.

## 🎯 Prochaines étapes

Suggestions d'amélioration :
- Intégration d'un CMS
- Système de gestion des membres
- Calendrier d'événements avancé
- Système de réservation
- Intégration de paiements réels
- Multilingue
- Application mobile

---

**Développé avec ❤️ pour la communauté chrétienne**
