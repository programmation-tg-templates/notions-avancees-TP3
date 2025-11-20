# Notions avancées - TP3 - Normaliser et enrichir des données avec map()

## Consignes

Vous recevez depuis un service web une liste d’utilisateurs, mais dans un format incomplet, parfois
incohérent :

- Le prénom et le nom sont séparés.
- Les rôles sont en minuscules ("admin", "editor", …).
- Les emails ne sont pas toujours en minuscule.
- Le système interne attend un objet formatté différemment.

Vous devez transformer ces données pour obtenir un format cohérent, lisible et utilisable par votre
application.

### Exemple de données d'entrée

```js
[
  { firstName: "alice", lastName: "MARTIN", role: "admin", email: "Alice@example.com" },
  { firstName: "bob", lastName: "durand", role: "editor", email: "BoB@Example.com" },
  { firstName: "carla", lastName: "MOREAU", role: "viewer", email: "carla@example.com" },
];
```

### Format attendu des données de sortie

```js
[
  {
    fullName: "Alice Martin",
    email: "alice@example.com",
    isAdmin: true
  },
  ...
]
```

### Règles de transformation

1. `fullName` = prénom + nom, avec majuscule au début et minuscules ensuite.
   Ecrivez une fonction utilitaire qui met une majuscule au début et le reste en minuscules.
2. L’email doit être converti en minuscule.
3. L’objet doit contenir un champ `isAdmin` :
   - `true` si `role === "admin"`
   - sinon `false`

## Types de données

Dans le fichier `src/types.ts`, vous devez créer les types `User` et `FormattedUser` pour représenter les données d'entrée et de sortie.

## Signatures des fonctions dans `src/index.ts`

Vous devez implémenter les fonctions suivantes :

### Fonction utilitaire `capitalize`

Cette fonction met une majuscule au début d'une chaîne et le reste en minuscules.

```ts
function capitalize(str: string): string;
```

**Exemple :**

```ts
capitalize("alice"); // "Alice"
capitalize("MARTIN"); // "Martin"
capitalize("dUrAnD"); // "Durand"
```

### Fonction `formatUserData`

Cette fonction transforme un utilisateur du format d'entrée vers le format de sortie attendu.

```ts
function formatUserData(user: User): FormattedUser;
```

**Exemple :**

```ts
const user = { firstName: "alice", lastName: "MARTIN", role: "admin", email: "Alice@example.com" };
formatUserData(user);
// { fullName: "Alice Martin", email: "alice@example.com", isAdmin: true }
```

### Fonction `formatUsers`

Cette fonction transforme un tableau d'utilisateurs en utilisant `map()`.

```ts
function formatUsers(users: User[]): FormattedUser[];
```

**Exemple :**

```ts
const users = [
  { firstName: "alice", lastName: "MARTIN", role: "admin", email: "Alice@example.com" },
  { firstName: "bob", lastName: "durand", role: "editor", email: "BoB@Example.com" },
];
formatUsers(users);
// [
//   { fullName: "Alice Martin", email: "alice@example.com", isAdmin: true },
//   { fullName: "Bob Durand", email: "bob@example.com", isAdmin: false }
// ]
```

## Conseils

- Utilisez la fonction `capitalize` dans `formatUserData` pour formater le prénom et le nom.
- Utilisez la méthode `.toLowerCase()` pour normaliser les emails.
- Utilisez la méthode `.map()` dans `formatUsers` pour transformer le tableau.
- N'oubliez pas d'exporter vos fonctions et vos types avec `export` pour qu'elles soient accessibles dans les tests.
