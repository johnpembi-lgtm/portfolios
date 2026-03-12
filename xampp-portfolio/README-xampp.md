# Instructions XAMPP Portfolio

## 1. Prérequis
- XAMPP installé/démarré (Apache + MySQL)
- Copiez ce dossier `xampp-portfolio` dans `C:\xampp\htdocs\portfolio`

## 2. Setup DB
1. Ouvrez http://localhost/phpmyadmin
2. Importez `sql_setup.sql` (crée DB `portfolio`)
3. User: root, pass vide

## 3. Test
- Frontend: http://localhost/portfolio/
- Admin: http://localhost/portfolio/admin.php (pass: admin123)
- APIs: http://localhost/portfolio/api/messages.php

## 4. Frontend APIs
Formulaire → `api/messages.php`
Projets → `api/projects.php`

## 5. Admin
Ajouter projets/messages, voir stats.

## Deploy
- htdocs pour local
- Hébergeur PHP/MySQL (Hostinger etc.) pour prod

