// Sélection des éléments du DOM
const section1 = document.getElementById('section1');
const section2 = document.getElementById('section2');
const surpriseBtn = document.getElementById('surpriseBtn');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const wishMessageDiv = document.getElementById('wishMessage');
const errorMessageDiv = document.getElementById('errorMessage');

// Fonction pour afficher un message d'erreur temporaire
function showError(message, duration = 3000) {
    if (errorMessageDiv) {
        errorMessageDiv.textContent = message;
        // Faire disparaître le message après 'duration' millisecondes
        setTimeout(() => {
            errorMessageDiv.textContent = '';
        }, duration);
    }
}

// Fonction pour afficher la section d'accueil et masquer la section message
function showHomeSection() {
    section1.style.display = 'flex'; // Rétablir le display flex (car en colonne sur mobile)
    section2.style.display = 'none';
    // Effacer les messages précédents
    if (errorMessageDiv) errorMessageDiv.textContent = '';
}

// Fonction pour afficher la section message et masquer l'accueil
function showMessageSection() {
    section1.style.display = 'none';
    section2.style.display = 'flex'; // On passe en flex pour le centrage
    // Générer et afficher le message de vœux
    displayWishMessage();
}

// Fonction pour générer un message aléatoire pour la journée de la femme
function generateWishMessage() {
    const messages = [
        "🌟 This year, we go beyond awareness. We demand RIGHTS that are protected, JUSTICE that is unbiased and ACTION that creates real change. No woman or girl should be left where she lives or who she is.✨",
        "💐 This year, we go beyond awareness. We demand RIGHTS that are protected, JUSTICE that is unbiased and ACTION that creates real change. No woman or girl should be left where she lives or who she is.💖",
        "🌹 Une femme c'est la liberté, la force et l'élégance incarnées. Célébrons-vous aujourd'hui et toujours ! 👑",
        "🌸 Joyeuse fête à celles qui portent la vie, qui sèment l'amour et qui changent le monde. Bravo ! 🎉",
        "💪 La femme est l'avenir de l'homme. Profitons de cette journée pour vous honorer comme vous le méritez. 🕊️",
        "✨ Que cette journée vous rappelle à quel point vous êtes exceptionnelles, uniques et indispensables. ✨"
    ];
    const randomIndex = Math.floor(Math.random() * messages.length);
    return messages[randomIndex];
}

// Fonction pour afficher le message dans le DOM
function displayWishMessage() {
    if (wishMessageDiv) {
        const message = generateWishMessage();
        wishMessageDiv.innerHTML = `<p>${message}</p>`;
    }
}

// Fonction pour gérer le clic sur le bouton surprise
function handleSurpriseClick(event) {
    event.preventDefault(); // Empêche tout comportement par défaut (utile si c'était un lien)
    
    // Obtenir l'heure actuelle
    const now = new Date();
    const currentHour = now.getHours();

    // Vérifier s'il est avant 18h (18:00)
    if (currentHour < 18) {
        showMessageSection();
    } else {
        showError("Désolé, ce message n'est disponible qu'avant 18h. Revenez demain !");
    }
}

// Fonction pour gérer le clic sur le bouton retour
function handleBackToHomeClick(event) {
    event.preventDefault();
    showHomeSection();
}

// --- Initialisation des écouteurs d'événements ---
if (surpriseBtn) {
    surpriseBtn.addEventListener('click', handleSurpriseClick);
} else {
    console.error("Le bouton 'surpriseBtn' est introuvable dans le DOM.");
}

if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', handleBackToHomeClick);
} else {
    console.error("Le bouton 'backToHomeBtn' est introuvable dans le DOM.");
}

// S'assurer que la section d'accueil est visible au chargement de la page
showHomeSection();

// Optionnel : Gérer le cas où l'utilisateur utilise le bouton "Précédent" du navigateur
window.addEventListener('popstate', function() {
    // Revenir à l'affichage de la section 1 si l'utilisateur revient en arrière
    showHomeSection();
});

// Petit bonus : Message dans la console pour les développeurs
console.log("Page prête pour célébrer la Journée de la Femme 2026 !");