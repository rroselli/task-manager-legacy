# Task Manager Legacy App

Applicazione legacy Angular 10 per la gestione di task - Perfetta per demo di refactoring con GitHub Copilot.

## 🎯 Funzionalità

- ✅ Aggiungere nuove task con titolo e descrizione
- ✅ Visualizzare lista di task
- ✅ Segnare task come completate/non completate
- ✅ Eliminare task
- ✅ Salvataggio automatico in localStorage

## 🚨 Problemi Legacy (da refactorare)

Questa app contiene volutamente diversi **code smells** tipici di codice legacy:

### 1. **Naming scarso**
- Nomi di variabili poco chiari (`i`, `t`, `d`, `c`)
- Metodi con nomi vaghi

### 2. **Uso di `var` invece di `let`/`const`**
- Codice pre-ES6

### 3. **Mancanza di type safety**
- Nessuna interfaccia TypeScript
- Parametri senza tipi

### 4. **Gestione errori assente**
- Nessun try-catch per localStorage
- Nessuna validazione input

### 5. **Logica duplicata**
- Cicli for ripetitivi
- Pattern inefficienti

### 6. **Codice morto**
- Metodi non utilizzati

### 7. **Inline styles nell'HTML**
- Stili misti tra CSS e HTML

## 🛠️ Setup

```bash
# Installare dipendenze
npm install

# Avviare l'app
npm start
```

L'app sarà disponibile su `http://localhost:4200`

## 📚 Esercizi di Refactoring

### Esercizio 1: Migliorare il modello
- Rinominare proprietà con nomi significativi
- Aggiungere interfaccia TypeScript
- Implementare tipi corretti

### Esercizio 2: Modernizzare il codice
- Sostituire `var` con `const`/`let`
- Usare arrow functions
- Implementare metodi array moderni (`.filter()`, `.find()`)

### Esercizio 3: Aggiungere error handling
- Try-catch per localStorage
- Validazione input
- Messaggi di errore user-friendly

### Esercizio 4: Test Coverage
- Aggiungere unit test per TaskService
- Test per componente principale

## 🎓 Obiettivi Didattici

Questa app serve per dimostrare come GitHub Copilot può:
1. Analizzare e spiegare codice legacy
2. Suggerire refactoring sicuri
3. Generare test
4. Modernizzare syntax obsoleto
5. Migliorare type safety

## 📝 Note

- Versione Angular: 10.2.0 (legacy)
- TypeScript: 4.0.2
- Nessuna libreria UI esterna
