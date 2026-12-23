// Outils de base : chaque fonction exécute une opération mathématique pure et renvoie le résultat.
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

// Aiguillage : dirige les nombres vers la bonne fonction de calcul selon l'opérateur.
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
        if (touche.textContent === '.') {
            if (affichage.includes('.')) return;
            if (affichage === '0') {
                affichage = '0.';
            } else {
                affichage = affichage + '.';
            }
            document.querySelector('#ecran').textContent = affichage;
            return;
        }
        if (affichage === '0') {
            affichage = touche.textContent;
        } else {
            affichage = affichage + touche.textContent;
        }
        document.querySelector('#ecran').textContent = affichage;
    });
});

const boutonBackspace = document.querySelector('#backspace');
if (boutonBackspace) {
    boutonBackspace.addEventListener('click', function () {
        if (resultatAffichage) return;
        if (affichage === '0') return;
        affichage = affichage.slice(0, -1);
        if (affichage === '') {
            affichage = '0';
        }
        document.querySelector('#ecran').textContent = affichage;
    });
}

const touchesOperateur = document.querySelectorAll('.operateur');
touchesOperateur.forEach(function (touche) {
    touche.addEventListener('click', function () {
        if (affichage === '0' && operateur !== null) {
            operateur = touche.textContent;
            return;
        }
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
    if (operateur === '÷' && Number(affichage) === 0) {
        document.querySelector('#ecran').textContent = 'Bien essayé, mais non.';
        premierNombre = null;
        operateur = null;
        deuxiemeNombre = null;
        affichage = '0';
        resultatAffichage = true;
        return;
    }
    deuxiemeNombre = Number(affichage);
    const resultat = operate(operateur, premierNombre, deuxiemeNombre);
    const resultatNettoyé = parseFloat(resultat.toFixed(4));
    affichage = String(resultatNettoyé);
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

window.addEventListener('keydown', function (event) {
    const key = event.key;
    if (!isNaN(key) || key === '.') {
        const boutonsChiffres = document.querySelectorAll('.chiffre');
        for (let b of boutonsChiffres) {
            if (b.textContent === key) {
                b.click();
                return;
            }
        }
    }
    if (['+', '-', '*', '/'].includes(key)) {
        let symbole = key;
        if (key === '*') symbole = '×';
        if (key === '/') symbole = '÷';
        const boutonsOps = document.querySelectorAll('.operateur');
        for (let b of boutonsOps) {
            if (b.textContent === symbole) {
                b.click();
                return;
            }
        }
    }
    if (key === 'Enter') {
        document.querySelector('#egal').click();
    }
    if (key === 'Backspace') {
        const btnBack = document.querySelector('#backspace');
        if (btnBack) btnBack.click();
    }
    if (key === 'Escape') {
        document.querySelector('#clear').click();
    }
});