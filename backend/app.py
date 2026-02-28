from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import json
import random
import nltk
from nltk.stem import SnowballStemmer
import numpy as np

app = Flask(__name__)
CORS(app)

# Initialisation du stemmer français
stemmer = SnowballStemmer('french')

# Charger le modèle et les données
try:
    with open('model.pkl', 'rb') as f:
        model_data = pickle.load(f)
        model = model_data['model']
        words = model_data['words']
        classes = model_data['classes']
except:
    model = None
    words = []
    classes = []

# Charger le dataset
try:
    with open('dataset.json', 'r', encoding='utf-8') as f:
        intents = json.load(f)
except:
    intents = {"intents": []}

def clean_up_sentence(sentence):
    """Tokenise et stemme une phrase"""
    sentence_words = nltk.word_tokenize(sentence.lower())
    sentence_words = [stemmer.stem(word) for word in sentence_words]
    return sentence_words

def bow(sentence, words):
    """Crée un sac de mots"""
    sentence_words = clean_up_sentence(sentence)
    bag = [0] * len(words)
    for s in sentence_words:
        for i, w in enumerate(words):
            if w == s:
                bag[i] = 1
    return np.array(bag)

def predict_class(sentence):
    """Prédit la classe d'intention"""
    if model is None:
        return [{"intent": "default", "probability": "1.0"}]
    
    bow_vec = bow(sentence, words)
    res = model.predict(np.array([bow_vec]))[0]
    ERROR_THRESHOLD = 0.25
    results = [[i, r] for i, r in enumerate(res) if r > ERROR_THRESHOLD]
    
    results.sort(key=lambda x: x[1], reverse=True)
    return_list = []
    for r in results:
        return_list.append({"intent": classes[r[0]], "probability": str(r[1])})
    
    if not return_list:
        return [{"intent": "default", "probability": "1.0"}]
    return return_list

def get_response(intents_list):
    """Obtient une réponse basée sur l'intention"""
    tag = intents_list[0]['intent']
    list_of_intents = intents['intents']
    
    for i in list_of_intents:
        if i['tag'] == tag:
            result = random.choice(i['responses'])
            return result
    
    return "Désolé, je n'ai pas compris. Pouvez-vous reformuler ?"

@app.route('/')
def home():
    return jsonify({
        "message": "Chatbot Éducatif API est en cours d'exécution",
        "status": "active",
        "model_loaded": model is not None
    })

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '')
        
        if not user_message:
            return jsonify({"response": "Message vide reçu"}), 400
        
        print(f"Message reçu: {user_message}")
        
        # Prédire l'intention
        ints = predict_class(user_message)
        print(f"Intention détectée: {ints}")
        
        # Obtenir la réponse
        response = get_response(ints)
        print(f"Réponse: {response}")
        
        return jsonify({
            "response": response,
            "intent": ints[0]['intent'],
            "confidence": ints[0]['probability']
        })
    
    except Exception as e:
        print(f"Erreur: {str(e)}")
        return jsonify({
            "response": "Désolé, une erreur s'est produite. Pouvez-vous réessayer ?",
            "error": str(e)
        }), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy"}), 200

if __name__ == '__main__':
    # Télécharger les ressources NLTK nécessaires
    try:
        nltk.data.find('tokenizers/punkt')
    except LookupError:
        nltk.download('punkt')
    
    app.run(debug=True, host='127.0.0.1', port=5000)
