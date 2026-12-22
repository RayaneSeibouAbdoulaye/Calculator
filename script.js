function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(operator, a, b) {
    if (operator === '+') return add(a, b);
    else if (operator === '-') return subtract(a, b);
    else if (operator === '×') return multiply(a, b);
    else if (operator === '÷') return divide(a, b);
}

let premierNombre = null;
let operateur = null;
let deuxiemeNombre = null;
let affichage = '0';
let resultatAffichage = false;

const touchesChiffres = document.querySelectorAll('.chiffre');
touchesChiffres.forEach(function (touche) {
    touche.addEventListener('click', function () {
        if (affichage === '0') {
            affichage = touche.textContent;
        } else {
            affichage = affichage + touche.textContent;
        }
        document.querySelector('#ecran').textContent = affichage;
    })
})
const touchesOperateur = document.querySelectorAll('.operateur');
touchesOperateur.forEach(function (touche) {
    touche.addEventListener('click', function () {
        premierNombre = Number(affichage);
        operateur = touche.textContent;
        affichage = '0';
        document.querySelector('#ecran').textContent = affichage;
    });
});

document.querySelector('#egal').addEventListener('click', function () {

    if (premierNombre === null || operateur === null) return; // garde : pas de calcul si une poche manque
    deuxiemeNombre = Number(affichage); // ardoise → poche C (en nombre)
    const resultat = operate(operateur, premierNombre, deuxiemeNombre); // lit poche B, calcule A et C
    affichage = String(resultat); // réponse → ardoise (en texte)
    document.querySelector('#ecran').textContent = affichage; // miroir écran
    resultatAffichage = true; // drapeau "on vient d'afficher un résultat"
});