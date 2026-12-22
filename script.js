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
        if (resultatAffichage === true) {
            affichage = '0';
            resultatAffichage = false;
        }
        if (affichage === '0') {
            affichage = touche.textContent;
        } else {
            affichage = affichage + touche.textContent;
        }
        document.querySelector('#ecran').textContent = affichage;
    });
});

const touchesOperateur = document.querySelectorAll('.operateur');
touche.addEventListener('click', function () {
    touchesOperateur.forEach(function (touche) {

        if (affichage === '0' && operateur !== null) {
            operateur = touche.textContent;
            return;
        }
        // chaîne (piège 1)
        if (premierNombre !== null && operateur !== null && affichage !== '0') {
            const resultat = operate(operateur, premierNombre, Number(affichage));
            premierNombre = resultat;
            affichage = String(resultat);
            document.querySelector('#ecran').textContent = affichage;
        }
        premierNombre = Number(affichage);
        operateur = touche.textContent;
        affichage = '0';
        document.querySelector('#ecran').textContent = affichage;
    });
});

document.querySelector('#egal').addEventListener('click', function () {
    if (premierNombre === null || operateur === null) return;
    deuxiemeNombre = Number(affichage);
    const resultat = operate(operateur, premierNombre, deuxiemeNombre);
    affichage = String(resultat);
    document.querySelector('#ecran').textContent = affichage;
    resultatAffichage = true;
});

document.querySelector('#clear').addEventListener('click', function () {
    premierNombre = null;
    operateur = null;
    deuxiemeNombre = null;
    affichage = '0';
    resultatAffichage = false;
    document.querySelector('#ecran').textContent = affichage;
});