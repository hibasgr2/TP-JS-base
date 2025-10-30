//Variables et portée

//Exercice1
// var x = 5
// let y = 10
// const z = 15

// x = 10;
// y = "hello"
// z = 19 

// => z = 19 
//   ^
// TypeError: Assignment to constant variable.


//Exercice2
// function testScope() {
//   if (true) {
//     var a = "var visible partout";
//     let b = "let visible ici seulement";
//   }
//   console.log(a);
//   console.log(b); // Pourquoi erreur ? => b defined en bloc if seulement
// }
// testScope();

//Fonctions classiques et fléchées

//Exercice 3
// function sayHello(name) {
//   return `Bonjour ${name}`;
// }
// // => fonction normal
// const sayHelloArrow = (name) => `Bonjour ${name}`;
// // Fonction flechee

//Exercice 4
// const person = {
//   name: "Sara",
//   sayHello: function () {
//     // console.log("Bonjour " + this.name); this => person
//   },
//   sayHelloArrow: () => {
//     // console.log("Bonjour " + this.name); this => lie a l'objet parent global => l'attribut name n'existe pas en objet global
//   },
// };

// person.sayHello();
// person.sayHelloArrow();


//Import / Export de modules (ES6)

// index.js
// import message, { PI, carre } from "./MathUtils.js";

// message(); // 📘 Module mathUtils chargé !
// console.log("PI =", PI);
// console.log("Carré de 5 =", carre(5));

// => Output

// 📘 Module mathUtils chargé ! 
// PI = 3.14 
// Carré de 5 = 25

// Tableaux et méthodes modernes

//Exercice 5 – Manipulation de base
// const fruits = ["pomme", "banane", "orange"];
// fruits.push("kiwi"); => Ajout a la fin
// fruits.pop(); => supp le dernier elm
// console.log(fruits);

//Exercice 6 – map, filter, reduce
//  const nums = [-1, 2, 3, 4, 5];

// // console.log(nums.map(n => n * 2));
// // => Output : [2 4 6 8 10 ]
// // traite chaqe element

// // Garde seulement les nombres pairs
// console.log(nums.filter(n => n % 2 === 0));
// // => OUtput : [ 2, 4 ]

// // Calcule la somme totale
// console.log(nums.reduce((sum, n) => sum + n, 0));
// // => 15 ( la somme des elements en initialisant sum par 0)


// // Exercice 7 – find, some, every
// console.log(nums.find(n => n > 3));
// // => 4 : le premier elem > 3
// console.log(nums.some(n => n < 0));
// // => false : 1 n 'est pas inf a 0'

// console.log(nums.every(n => n > 0));
// // => true : chaque elm > 0

// Objets et déstructuration

// Exercice 8
// const user = { id: 1, name: "Ali", city: "Rabat" };

// // Déstructuration
// const { name, city } = user;
// console.log(`${name} habite à ${city}`);
//  => Ali habite à Rabat
//  name contient la valeur the user.name et city contient user.city

// Renommage
// const { name: fullName, ...rest } = user;
// console.log(fullName); => Ali (fullname comme alias de var name)
// console.log(rest); => { id: 1, city: 'Rabat' }


// Asynchronisme et Promesses

// Exercice 9 – Promise simple
// const p = new Promise((resolve) => {
//   setTimeout(() => resolve("Opération terminée !"), 2000);
// });

// p.then(result => console.log(result));
// => apres 2s : Opération terminée !
// Promise : Représente une opération asynchrone qui n'est pas encore terminee
// Après ces 2 secondes, on exécute resolve("Opération terminée !") 
// => ce qui termine la promesse et fournit le résultat (result) "Opération terminée !".

// Exercice 10 – async/await
// async function getUsers() {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await res.json();
//     console.log(data);
//   } catch (e) {
//     console.error("Erreur :", e.message);
//   }
// }

// getUsers();

// async:Rend la fonction asynchrone => renvoie une promesse
// await:Attend la fin d'une promesse avant de continuer
// fetch :Fait une requête HTTP et retourne une promesse
// try/catch:Gère proprement les erreurs

// [
//    {
//     id: 1,
//     name: 'Leanne Graham',
//     username: 'Bret',
//     email: 'Sincere@april.biz',
//     address: {
//       street: 'Kulas Light',
//       suite: 'Apt. 556',
//       city: 'Gwenborough',
//       zipcode: '92998-3874',
//       geo: [Object]
//     },
//     phone: '1-770-736-8031 x56442',
//     website: 'hildegard.org',
//     company: {
//       name: 'Romaguera-Crona',
//       catchPhrase: 'Multi-layered client-server neural-net',
//       bs: 'harness real-time e-markets'
//     }
//   },
//   .........

// ]

// Fonctions avancées et opérateurs modernes

// Exercice 11 
//  Template literals

// const name = "Nadia";
// const hour = new Date().getHours();  => creation d'un objet de type Date puis l'initialiser par l'heure actuelle
// console.log(`Bonjour ${name}, il est ${hour}h`);
// => Bonjour Nadia, il est 21h

// Exercice 12 – Spread / Rest
// const arr1 = [1, 2];
// const arr2 = [...arr1, 3, 4];
// console.log(arr2);
// => [ 1, 2, 3, 4 ] : decomposition de arr1 
// => // Sans spread
// // [[1, 2], 3, 4]


// function sum(...numbers) {
//   return numbers.reduce((a, b) => a + b, 0);
// }
// console.log(sum(1, 2, 3, 4));
// => 10  : la somme des valeurs passe en param
// Rest (...numbers )Regroupe plusieurs valeurs en un tableau

// Exercice 13 – Optional chaining et Nullish coalescing
// const settings = { theme: null };
// console.log(settings.theme ?? "light"); // light
// // => ?? Coalescence nulle : x ?? 'valeur' => si x est null / undefined on n'afficher val par defaut ( valeur)

// const user2 = { profile: { email: "x@y.com" } };
// console.log(user2.profile?.email); // x@y.com
// console.log(user2.address?.city);  // undefined
// // => ?. Chaînage optionnel : undefined au lieu d'erreur le cas d'inexistance


// Gestion des produits
// Objectif

// 1. Définit une liste de produits (nom, prix, date d'expiration).
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();
//2.Filtre les produits non expirés
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
//3.Calcule la somme totale.
const total = valides.reduce((s, p) => s + p.prix, 0);
//4.	Affiche le résultat formaté.
console.log("Produits valides :", valides);
// => Produits valides : [
//   { nom: 'Lait', prix: 10, expireLe: '2025-12-01' },
//   { nom: 'Jus', prix: 8, expireLe: '2026-02-15' }
// ]
console.log("Total :", total, "DH");
// =>Total : 18 DH








