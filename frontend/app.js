// Configuration
const API_URL = 'http://127.0.0.1:5000/chat';

// Éléments DOM
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const statusDot = document.querySelector('.status-dot');
const statusText = document.querySelector('.status-text');

// État de l'application
let isWaitingForResponse = false;

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    userInput.focus();
    checkServerStatus();
});

// Vérifier le statut du serveur
async function checkServerStatus() {
    try {
        const response = await fetch('http://127.0.0.1:5000/health');
        if (response.ok) {
            updateStatus(true);
        } else {
            updateStatus(false);
        }
    } catch (error) {
        updateStatus(false);
    }
}

// Mettre à jour le statut de connexion
function updateStatus(isOnline) {
    if (isOnline) {
        statusDot.style.background = '#4ade80';
        statusText.textContent = 'En ligne';
    } else {
        statusDot.style.background = '#ef4444';
        statusText.textContent = 'Hors ligne';
    }
}

// Écouteurs d'événements
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Fonction principale d'envoi de message
async function sendMessage() {
    const message = userInput.value.trim();
    
    // Vérifications
    if (!message) return;
    if (isWaitingForResponse) return;
    
    // Désactiver l'entrée pendant le traitement
    isWaitingForResponse = true;
    sendBtn.disabled = true;
    userInput.disabled = true;
    
    // Afficher le message de l'utilisateur
    addMessage(message, 'user');
    userInput.value = '';
    
    // Afficher l'indicateur de frappe
    const typingIndicator = showTypingIndicator();
    
    try {
        // Envoyer la requête au backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message })
        });
        
        // Vérifier la réponse
        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Supprimer l'indicateur de frappe
        removeTypingIndicator(typingIndicator);
        
        // Afficher la réponse du bot
        if (data.response) {
            addMessage(data.response, 'bot');
            updateStatus(true);
        } else {
            throw new Error('Réponse vide du serveur');
        }
        
    } catch (error) {
        console.error('Erreur:', error);
        
        // Supprimer l'indicateur de frappe
        removeTypingIndicator(typingIndicator);
        
        // Afficher un message d'erreur
        addMessage(
            "Désolé, je ne peux pas me connecter au serveur. Vérifiez que le backend Flask est bien lancé sur http://127.0.0.1:5000",
            'bot',
            true
        );
        
        updateStatus(false);
    } finally {
        // Réactiver l'entrée
        isWaitingForResponse = false;
        sendBtn.disabled = false;
        userInput.disabled = false;
        userInput.focus();
    }
}

// Ajouter un message à la conversation
function addMessage(text, sender, isError = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    // Avatar
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = sender === 'user' ? '👤' : '🤖';
    
    // Contenu
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    if (isError) {
        contentDiv.style.background = '#fee2e2';
        contentDiv.style.color = '#991b1b';
        contentDiv.style.borderLeft = '3px solid #ef4444';
    }
    
    // Convertir les retours à la ligne en <br>
    const formattedText = text.replace(/\n/g, '<br>');
    contentDiv.innerHTML = `<p>${formattedText}</p>`;
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll vers le bas
    scrollToBottom();
}

// Afficher l'indicateur de frappe
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.id = 'typing-indicator';
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.textContent = '🤖';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'typing-indicator';
    indicatorDiv.innerHTML = '<span></span><span></span><span></span>';
    
    contentDiv.appendChild(indicatorDiv);
    typingDiv.appendChild(avatarDiv);
    typingDiv.appendChild(contentDiv);
    chatMessages.appendChild(typingDiv);
    
    scrollToBottom();
    
    return typingDiv;
}

// Supprimer l'indicateur de frappe
function removeTypingIndicator(indicator) {
    if (indicator && indicator.parentNode) {
        indicator.parentNode.removeChild(indicator);
    }
}

// Scroller vers le bas de la conversation
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Messages de suggestions
const suggestions = [
    "Comment résoudre une équation du second degré ?",
    "Explique-moi la photosynthèse",
    "Quels sont tes conseils pour mieux mémoriser ?",
    "Aide-moi avec la conjugaison française"
];

// Afficher une suggestion aléatoire si l'utilisateur est inactif
let inactivityTimer;

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        if (chatMessages.children.length > 1) { // Si la conversation a commencé
            const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
            addMessage(
                `💡 Suggestion : "${randomSuggestion}"`,
                'bot'
            );
        }
    }, 60000); // 1 minute d'inactivité
}

userInput.addEventListener('input', resetInactivityTimer);
userInput.addEventListener('click', resetInactivityTimer);

// Démarrer le timer
resetInactivityTimer();

// Log pour le débogage
console.log('Chatbot Éducatif initialisé');
console.log('API URL:', API_URL);
