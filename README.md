# 📚 API REST - Gestion de Bibliothèque

## 📌 Introduction
Cette API REST permet de gérer une collection de livres dans une bibliothèque.  
Elle offre des fonctionnalités pour **ajouter**, **lister**, **modifier**, **supprimer** et **afficher** les détails des livres.  
Un système d'**upload d'image de couverture** est inclus, ainsi que la **pagination et le tri** des résultats.

---

## 🎯 Objectifs
- Concevoir une API REST complète pour la gestion d'une bibliothèque.
- Utiliser des standards modernes : **Node.js, Express, MongoDB, Mongoose, JWT, Joi, Multer**.
- Assurer la sécurité et la validation des données.
- Fournir une documentation claire pour l'utilisation de l'API.

---

## 🛠️ Stack Technique
- **Node.js** : Environnement d'exécution JavaScript côté serveur.
- **Express.js** : Framework minimaliste pour créer l'API.
- **MongoDB** : Base de données NoSQL.
- **Mongoose** : ODM pour interagir avec MongoDB.
- **JWT** : Authentification par jetons.
- **Joi** : Validation des données d'entrée.
- **Multer** : Gestion de l'upload de fichiers.
- **Helmet & CORS** : Sécurité et gestion des accès.

---

## 📂 Structure du projet
```
bibliotheque-api/
├─ src/
│  ├─ config/          # Configuration (MongoDB)
│  ├─ controllers/     # Logique métier
│  ├─ middlewares/     # Middlewares (auth, erreurs, upload)
│  ├─ models/          # Schémas Mongoose
│  ├─ routes/          # Routes Express
│  ├─ validators/      # Validation Joi
│  └─ server.js        # Point d'entrée
├─ uploads/            # Images uploadées
├─ .env
├─ package.json
└─ README.md
```

---

## ⚙️ Installation et Lancement
1. **Cloner le projet**

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer l'environnement**
Créer un fichier `.env` à la racine :
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/bibliotheque
JWT_SECRET=une_cle_secrete_longue
TOKEN_EXPIRES_IN=7d
UPLOAD_DIR=uploads
```

4. **Lancer en développement**
```bash
npm run dev
```

5. **Accéder à l'API**
```
http://localhost:3000/api
```

---

## 🚀 Endpoints de l'API

### 📌 Authentification
| Méthode | URL          | Description           | Auth requise |
|---------|-------------|----------------------|--------------|
| POST    | /register   | Créer un utilisateur | ❌ |
| POST    | /login      | Se connecter         | ❌ |

---

### 📚 Livres
| Méthode | URL             | Description                     | Auth requise |
|---------|----------------|---------------------------------|--------------|
| POST    | /books         | Créer un livre                   | ✅ |
| GET     | /books         | Lister les livres (pagination)   | ❌ |
| GET     | /books/:id     | Voir les détails d’un livre      | ❌ |
| PUT     | /books/:id     | Modifier un livre                | ✅ |
| DELETE  | /books/:id     | Supprimer un livre               | ✅ |
| POST    | /upload        | Uploader une couverture          | ✅ |

---

## 🔍 Paramètres de requête pour GET /books
- **page** : numéro de page (par défaut `1`)
- **limit** : nombre de livres par page (par défaut `10`)
- **sortBy** : champ de tri (`title`, `author`, `createdAt`)
- **order** : ordre (`asc` ou `desc`)

---

## 📥 Exemple de requêtes

### 1️⃣ Ajouter un livre avec couverture
```bash
curl -X POST http://localhost:5000/api/books   -H "Authorization: Bearer VOTRE_TOKEN"   -F "title=Le Petit Prince"   -F "author=Antoine de Saint-Exupéry"   -F "summary=Un conte poétique et philosophique"   -F "cover=@/chemin/vers/image.jpg"
```

### 2️⃣ Lister les livres
```bash
curl "http://localhost:5000/api/books?page=1&limit=5&sortBy=title&order=asc"
```

### 3️⃣ Modifier un livre
```bash
curl -X PUT http://localhost:5000/api/books/ID_DU_LIVRE   -H "Authorization: Bearer VOTRE_TOKEN"   -H "Content-Type: application/json"   -d '{"summary":"Résumé mis à jour"}'
```

---

## 🔐 Sécurité
- Les routes de création, modification et suppression sont protégées par **JWT**.
- Les images sont limitées à **2 Mo** et au format **.jpg / .png**.
- Les entrées sont validées avec **Joi**.
- Les en-têtes HTTP sont sécurisés avec **Helmet**.

---

## 📌 Améliorations possibles
- Ajout d’un champ `catégorie` ou `genre`.
- Recherche avancée (par titre, auteur, catégorie).
- Stockage des images sur un service cloud (S3, Cloudinary).
- Tests unitaires avec Jest/Supertest.

