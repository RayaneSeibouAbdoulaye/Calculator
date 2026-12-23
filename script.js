/* =========================================
   1. LES OUTILS DE CALCUL (Les fonctions)
   ========================================= */

// Fonction pour additionner deux nombres
function add(a, b) {
    return a + b;
}

// Fonction pour soustraire deux nombres
function subtract(a, b) {
    return a - b;
}

// Fonction pour multiplier deux nombres
function multiply(a, b) {
    return a * b;
}

// Fonction pour diviser deux nombres
function divide(a, b) {
    return a / b;
}

// Le Chef d'orchestre : Il choisit quel outil utiliser selon le signe (+, -, etc.)
function operate(operator, a, b) {
    if (operator === '+') return add(a, b); // Si c'est +, on appelle add
    else if (operator === '-') return subtract(a, b); // Si c'est -, on appelle subtract
    else if (operator === '×') return multiply(a, b); // Si c'est ×, on appelle multiply
    else if (operator === '÷') return divide(a, b); // Si c'est ÷, on appelle divide
}

/* =========================================
   2. LA MÉMOIRE (Les variables)
   ========================================= */

let premierNombre = null; // Casier pour stocker le 1er nombre (vide au début)
let operateur = null; // Casier pour stocker le signe choisi (+, -, etc.)
let deuxiemeNombre = null; // Casier pour le 2ème nombre (pas toujours utilisé)
let affichage = '0'; // Ce qu'on voit sur l'écran (c'est du texte)
let resultatAffiche = false; // Interrupteur : vrai si on vient de faire un calcul

/* =========================================
   3. LES CHIFFRES ET LE POINT (Boutons 0-9 et .)
   ========================================= */

// On sélectionne TOUS les boutons chiffres ET le bouton point (grâce à la virgule)
const touchesChiffres = document.querySelectorAll('.chiffre, .point');

// Pour chaque bouton trouvé, on ajoute une écoute (on attend un clic)
touchesChiffres.forEach(function (touche) {
    touche.addEventListener('click', function () {

        // Si on vient de finir un calcul, on efface tout pour recommencer
        if (resultatAffiche === true) {
            affichage = '0';
            resultatAffiche = false;
        }

        // GESTION SPÉCIALE DU POINT (.)
        if (touche.textContent === '.') {
            // Si l'écran contient déjà un point, on arrête tout (return)
            if (affichage.includes('.')) return;

            // Si l'écran est à 0, on met "0."
            if (affichage === '0') {
                affichage = '0.';
            } else {
                // Sinon on ajoute juste le point à la fin
                affichage = affichage + '.';
            }
            // On met à jour l'écran et on sort de la fonction
            document.querySelector('#ecran').textContent = affichage;
            return;
        }

        // GESTION NORMALE DES CHIFFRES
        if (affichage === '0') {
            // Si c'est le début, on remplace le 0 par le chiffre cliqué
            affichage = touche.textContent;
        } else {
            // Sinon, on colle le nouveau chiffre à la suite (ex: 1 devient 12)
            affichage = affichage + touche.textContent;
        }

        // On affiche le nouveau texte sur l'écran
        document.querySelector('#ecran').textContent = affichage;
    });
});

/* =========================================
   4. LE BOUTON BACKSPACE (Effacer un chiffre)
   ========================================= */

const boutonBackspace = document.querySelector('#backspace');

// Si le bouton existe vraiment dans le HTML...
if (boutonBackspace) {
    boutonBackspace.addEventListener('click', function () {
        // Si c'est un résultat de calcul, on ne fait rien
        if (resultatAffiche) return;
        // Si c'est déjà 0, on ne fait rien
        if (affichage === '0') return;

        // On coupe le dernier caractère du texte (la gomme)
        affichage = affichage.slice(0, -1);

        // Si après la coupe il ne reste rien, on remet 0
        if (affichage === '') {
            affichage = '0';
        }

        // On met à jour l'écran
        document.querySelector('#ecran').textContent = affichage;
    });
}

/* =========================================
   5. LES OPÉRATEURS (+, -, ×, ÷)
   ========================================= */

const touchesOperateur = document.querySelectorAll('.operateur');

touchesOperateur.forEach(function (touche) {
    touche.addEventListener('click', function () {

        // CAS 1 : Changement d'avis (ex: on tape + puis on clique sur - sans mettre de chiffre)
        // Si l'écran est à 0 et qu'un opérateur est déjà choisi, on change juste l'opérateur
        if (affichage === '0' && operateur !== null) {
            operateur = touche.textContent;
            return; // On arrête là, pas besoin de faire plus
        }

        // CAS 2 : Chaîne de calcul (ex: 12 + 7 - ...)
        // Si on a déjà un 1er nombre, un signe, et un 2ème nombre affiché, on calcule tout de suite
        if (premierNombre !== null && operateur !== null && affichage !== '0') {
            const resultat = operate(operateur, premierNombre, Number(affichage));
            premierNombre = resultat; // On garde le résultat pour la suite
            affichage = String(resultat); // On l'affiche brièvement
            document.querySelector('#ecran').textContent = affichage;
        }

        // ACTION STANDARD : On enregistre ce qu'il y a à l'écran comme "1er nombre"
        premierNombre = Number(affichage);
        // On enregistre le nouveau signe cliqué
        operateur = touche.textContent;
        // On remet l'écran à 0 pour attendre le prochain chiffre
        affichage = '0';
        document.querySelector('#ecran').textContent = affichage;
    });
});

/* =========================================
   6. LE BOUTON ÉGAL (=)
   ========================================= */

document.querySelector('#egal').addEventListener('click', function () {

    // Si on n'a pas de nombre ou pas de signe, on ne fait rien
    if (premierNombre === null || operateur === null) return;

    // PIÈGE : Division par zéro
    if (operateur === '÷' && Number(affichage) === 0) {
        document.querySelector('#ecran').textContent = 'Bien essayé, mais non.';
        // On vide tout pour repartir proprement
        premierNombre = null;
        operateur = null;
        deuxiemeNombre = null;
        affichage = '0';
        resultatAffiche = true;
        return; // On sort, pas de calcul
    }

    // On récupère le 2ème nombre depuis l'écran
    deuxiemeNombre = Number(affichage);

    // On lance le calcul avec le chef d'orchestre
    const resultat = operate(operateur, premierNombre, deuxiemeNombre);

    // On nettoie le résultat (on coupe après 4 décimales pour éviter les bugs bizarres)
    const resultatNettoyé = parseFloat(resultat.toFixed(4));

    // On affiche le résultat final
    affichage = String(resultatNettoyé);
    document.querySelector('#ecran').textContent = affichage;

    // On dit "c'est un résultat fini" (pour que le prochain chiffre efface tout)
    resultatAffiche = true;
});

/* =========================================
   7. LE BOUTON CLEAR (C)
   ========================================= */

document.querySelector('#clear').addEventListener('click', function () {
    // On vide tous les casiers mémoire
    premierNombre = null;
    operateur = null;
    deuxiemeNombre = null;
    affichage = '0';
    resultatAffiche = false;
    // On remet l'écran à 0
    document.querySelector('#ecran').textContent = affichage;
});

/* =========================================
   8. LE CLAVIER PHYSIQUE (Touche du vrai clavier)
   ========================================= */

window.addEventListener('keydown', function (event) {
    const key = event.key; // La touche pressée (ex: "7", "+", "Enter")

    // Si c'est un chiffre ou un point
    if (!isNaN(key) || key === '.') {
        // On cherche les boutons correspondants (chiffres ET point)
        const boutonsChiffres = document.querySelectorAll('.chiffre, .point');

        // On parcourt la liste pour trouver celui qui correspond à la touche
        for (let b of boutonsChiffres) {
            if (b.textContent === key) {
                b.click(); // On simule un clic dessus !
                return; // On arrête
            }
        }
    }

    // Si c'est un opérateur (+, -, *, /)
    if (['+', '-', '*', '/'].includes(key)) {
        let symbole = key;
        if (key === '*') symbole = '×'; // Le clavier envoie * mais on veut ×
        if (key === '/') symbole = '÷'; // Le clavier envoie / mais on veut ÷

        const boutonsOps = document.querySelectorAll('.operateur');
        for (let b of boutonsOps) {
            if (b.textContent === symbole) {
                b.click(); // Simulation du clic
                return;
            }
        }
    }

    // Si c'est Entrée (pour le =)
    if (key === 'Enter') {
        document.querySelector('#egal').click();
    }

    // Si c'est Backspace (pour effacer)
    if (key === 'Backspace') {
        const btnBack = document.querySelector('#backspace');
        if (btnBack) btnBack.click();
    }

    // Si c'est Escape (pour le C)
    if (key === 'Escape') {
        document.querySelector('#clear').click();
    }
});