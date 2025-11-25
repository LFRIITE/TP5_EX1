// Exercice 1 : opérations sur deux nombres

// Demander à l'utilisateur de saisir deux nombres
let nombre1 = parseFloat(prompt("Entrez le premier nombre :"));
let nombre2 = parseFloat(prompt("Entrez le deuxième nombre :"));

// Calculs
let somme = nombre1 + nombre2;
let difference = nombre1 - nombre2;
let produit = nombre1 * nombre2;
let quotient = nombre1 / nombre2;

// Affichage des résultats dans la console
console.log("Somme : " + somme);
console.log("Différence : " + difference);
console.log("Produit : " + produit);
console.log("Quotient : " + quotient);