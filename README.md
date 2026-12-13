# Cabinet Vétérinaire – site vitrine

Site vitrine React + Vite, responsive et multilingue (français, arabe, anglais).

## 1. Prérequis
- Windows 10/11
- Node.js LTS installé
- Internet lors de la première installation des dépendances

## 2. Lancer le site sur votre ordinateur
1. Décompressez le ZIP.
2. Ouvrez le dossier `cabinet-veterinaire`.
3. Dans ce dossier, cliquez dans la barre d'adresse de l'Explorateur, tapez `cmd`, puis Entrée.
4. Exécutez :
   ```bash
   npm install
   npm run dev
   ```
5. Ouvrez l'adresse locale affichée par Vite, généralement `http://localhost:5173`.

Pour arrêter le serveur : `Ctrl + C`.

## 3. Informations à compléter
Ouvrez `src/config.js` et remplacez les champs vides par les coordonnées exactes :
- `phone`
- `whatsapp` (format international, chiffres seulement, sans +)
- `facebook`
- `instagram`
- `maps`
- `googleReviews`

Ne laissez pas de faux numéro ou de faux lien. Le formulaire WhatsApp fonctionne dès que `whatsapp` est renseigné.

## 4. Ajouter les photos
Placez vos images dans `src/assets/images/`. Les emplacements visuels actuels sont des placeholders. Pour afficher les vraies photos, il faudra ensuite remplacer les blocs `photo-placeholder` dans `src/App.jsx` par des balises `<img>` pointant vers vos fichiers.

## 5. Vérifier la version de production
```bash
npm run build
npm run preview
```

Le dossier final généré est `dist/`.

## 6. Publication
Le projet n'est pas publié automatiquement. Vous pouvez d'abord le tester localement. Avant toute mise en ligne, complétez les coordonnées, les liens sociaux, l'adresse précise et les photos officielles.
