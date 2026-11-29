# JobLink — Mini-projet MERN

## Installation
Prérequis : Node.js 18+, MongoDB local et MongoDB Compass.

### 1. Préparer MongoDB
Créer la base `joblink` et les collections avec les commandes Mongosh fournies séparément dans `JobLink_MongoCompass.js` (ne pas chercher ce fichier dans ce ZIP).

### 2. Backend
```bash
cd backend
npm install
```
Copier `.env.example` vers `.env`. L'URI par défaut est `mongodb://127.0.0.1:27017/joblink`.
```bash
npm run seed
npm run dev
```
Le script seed recrée les données et génère 10 000 offres. Il supprime les données existantes des collections : à exécuter uniquement pour réinitialiser la base.

### 3. Frontend
Dans un autre terminal :
```bash
cd frontend
npm install
npm run dev
```
Ouvrir http://localhost:5173

## Routes
- GET `/api/health`
- GET `/api/jobs` : pagination, recherche textuelle, filtres
- GET `/api/jobs/meta/categories`
- GET `/api/jobs/:id`
- POST `/api/jobs`
- PUT `/api/jobs/:id`
- DELETE `/api/jobs/:id`
- GET/POST `/api/companies`
- GET/POST `/api/candidates`
- GET/POST `/api/applications`
- PATCH `/api/applications/:id/status`
- GET `/api/stats/jobs-by-category`
- GET `/api/stats/applications-by-month`
- GET `/api/stats/top-companies`

## Modélisation
5 collections : jobs, companies, candidates, applications, categories.
Relation imbriquée 1-N : skills et requirements sont des tableaux intégrés dans chaque document job.
Relation référencée : jobs.companyId référence companies._id, car une entreprise peut publier plusieurs offres.
Dates : publishedAt, applicationDate. Numériques : salary, experienceYears.
Index textuel : title, description, skills et location.
Agrégations : $group, $sum, $avg, $sort, $project, $year, $month, $limit, $lookup, $unwind.
