# Tchaî - Chaîne des transactions

Système de gestion de transactions électroniques accessible via une API HTTP, conçu pour garantir progressivement l'intégrité et l'authenticité des échanges (hachage, chaînage des blocs et cryptographie asymétrique).

## Auteurs

| Prénom & Nom | Compte GitHub | Email |
| :--- | :--- | :--- |
| Esteban Mezazem | [@ESTEBAN237](https://github.com/ESTEBAN237) | mezazemesteban@gmail.com |
| | | |

## Choix techniques et architecture

### Langage et Framework : Node.js & Express
* **Maîtrise technique :** Développement déjà maîtrisé sur l'environnement Node.js, permettant une mise en œuvre rapide et structurée de l'API REST.
* **Pertinence pour le projet :** Node.js est largement utilisé dans l'écosystème Web3 et blockchain (notamment pour les nœuds légers, les API d'interaction et les outils cryptographiques). Son module natif `crypto` intègre directement les fonctions de hachage (SHA-256) et de signatures asymétriques nécessaires aux évolutions v2 à v4 du projet.

### Stockage des données : Fichier JSON
* **Travail collaboratif et portabilité :** Contrairement à un serveur de base de données relationnelle (comme MariaDB ou PostgreSQL) qui imposerait à chaque collaborateur ou évaluateur d'installer, configurer et peupler une instance locale, le fichier JSON est autonome et immédiatement exploitable après un simple `git clone`.
* **Adéquation avec le cahier des charges :** Le format JSON facilite la lecture chronologique du registre et permet d'exécuter directement les scénarios d'attaque prévus dans la suite du TP (altération de montants, suppression ou injection de transactions directement dans le fichier de données).

## Installation et lancement

```bash
# Installer les dépendances
npm install

# Lancer le serveur (par défaut sur le port 3000)
node index.js