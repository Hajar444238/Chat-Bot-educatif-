# 🎓 Chatbot Éducatif - Guide Complet

Un chatbot intelligent pour aider les étudiants avec leurs questions éducatives en mathématiques, français, sciences, histoire, géographie et conseils d'étude.

## 📁 Structure du Projet

```
chatbot/
├── backend/
│   ├── app.py              # Serveur Flask (API)
│   ├── model.pkl           # Modèle NLP entraîné
│   ├── vectorizer.pkl      # Script d'entraînement
│   ├── dataset.csv         # Dataset principal
│   └── dataset.json        # Dataset avancé (intents)
│
└── frontend/
    ├── index.html          # Interface chat
    ├── style.css           # Design moderne
    └── app.js              # Communication AJAX avec Flask
```

## 🚀 Installation

### Étape 1: Prérequis

Assurez-vous d'avoir Python installé (version 3.7+).

### Étape 2: Installer les dépendances

Ouvrez un terminal dans le dossier `backend/` et exécutez :

```bash
pip install flask flask-cors nltk scikit-learn numpy --break-system-packages
```

### Étape 3: Entraîner le modèle

**IMPORTANT:** Avant de lancer l'application, vous devez entraîner le modèle NLP.

```bash
cd backend
python vectorizer.pkl
```

Vous devriez voir :
```
✅ Entraînement terminé avec succès!
Modèle sauvegardé dans model.pkl
```

### Étape 4: Lancer le serveur Flask

```bash
python app.py
```

Le serveur démarrera sur `http://127.0.0.1:5000`

Vous devriez voir :
```
* Running on http://127.0.0.1:5000
* Debugger is active!
```

### Étape 5: Ouvrir l'interface web

1. Ouvrez le fichier `frontend/index.html` dans votre navigateur
2. Ou double-cliquez sur `index.html`

## 💬 Utilisation

### Exemples de questions à poser :

**Mathématiques:**
- "Comment résoudre une équation ?"
- "Explique-moi l'algèbre"
- "Aide-moi avec la géométrie"

**Français:**
- "Comment conjuguer les verbes ?"
- "Règles de grammaire"
- "Aide avec l'orthographe"

**Sciences:**
- "Qu'est-ce que la photosynthèse ?"
- "Explique la physique"
- "Comment fonctionne la chimie ?"

**Histoire & Géographie:**
- "Parle-moi de la Révolution française"
- "Quelles sont les capitales du monde ?"
- "Histoire du monde"

**Conseils d'étude:**
- "Comment mieux étudier ?"
- "Techniques de mémorisation"
- "Comment se concentrer ?"

**Motivation:**
- "Je suis découragé"
- "C'est trop difficile"
- "Je n'y arrive pas"

## 🔧 Dépannage

### Erreur 405 (Method Not Allowed)

Si vous voyez `"GET /chat HTTP/1.1" 405`, c'est parce que vous essayez d'accéder à `/chat` directement dans le navigateur. C'est normal ! Utilisez l'interface `index.html` à la place.

### Erreur CORS

Si vous avez des erreurs CORS dans la console :
```bash
pip install flask-cors --break-system-packages
```

Vérifiez que `CORS(app)` est bien présent dans `app.py`.

### Le chatbot ne répond pas

1. Vérifiez que le backend Flask est lancé (`python app.py`)
2. Vérifiez la console du navigateur (F12) pour voir les erreurs
3. Vérifiez que `model.pkl` existe dans le dossier `backend/`
4. Si `model.pkl` n'existe pas, relancez `python vectorizer.pkl`

### Erreur "Module not found"

Si vous voyez des erreurs comme `ModuleNotFoundError: No module named 'flask'`:
```bash
pip install flask flask-cors nltk scikit-learn numpy --break-system-packages
```

## 📊 Dataset

Le chatbot utilise un dataset JSON avec des **intentions** (intents):
- Salutations
- Remerciements
- Mathématiques
- Français
- Sciences
- Histoire
- Géographie
- Conseils d'étude
- Motivation

Vous pouvez enrichir le dataset en modifiant `dataset.json` puis en réentraînant le modèle avec `python vectorizer.pkl`.

## 🎨 Personnalisation

### Modifier le design

Éditez `frontend/style.css` pour changer les couleurs, polices, etc.

### Ajouter de nouvelles intentions

1. Modifiez `backend/dataset.json`
2. Ajoutez de nouveaux patterns et réponses
3. Réentraînez le modèle : `python vectorizer.pkl`
4. Relancez le serveur : `python app.py`

## 🧠 Technologies utilisées

- **Backend:** Flask (Python)
- **NLP:** NLTK, Scikit-learn
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **ML:** Naive Bayes Classifier

## 📝 Notes

- Le modèle utilise TF-IDF pour la vectorisation
- Stemming français avec SnowballStemmer
- Classification avec Naive Bayes Multinomial
- Interface responsive (mobile-friendly)

## 🆘 Support

Si vous rencontrez des problèmes :
1. Vérifiez que toutes les dépendances sont installées
2. Vérifiez que le modèle est bien entraîné
3. Consultez les logs du serveur Flask
4. Consultez la console du navigateur (F12)

## 📄 Licence

Projet éducatif libre d'utilisation.

---

**Bon apprentissage ! 🎓**
