# Space Invaders



**Sviluppatore:** Capo Gianluca



Clone del classico *Space Invaders* con l'implementazione delle classiche logistiche di gioco.

Il giocatore controlla una navicella, spara agli alieni, si protegge dietro barriere distruttibili e cerca di eliminare tutta l’armata prima che atterri.



## Controlli

- **← Freccia sinistra:** muovi a sinistra

- **→ Freccia destra:** muovi a destra

- **Spazio:** spara (massimo **1** proiettile del giocatore sullo schermo alla volta)



## Funzionalità principali

- **Canvas 800×600** con HUD (punteggio e vita) aggiornato in tempo reale.

- **Armata di alieni** (4 righe × 8 colonne) con movimento orizzontale e discesa quando tocca i bordi.

- **Sistema vite**: il giocatore parte con **3 HP**, e perde **0.5 HP** per ogni colpo nemico (visualizzazione con cuori ❤️).

- **Proiettili del giocatore**: eliminano gli alieni e aumentano il punteggio (**+30** per alieno).

- **Proiettili nemici**: sparo casuale da un alieno e collisione con barriere/giocatore.

- **3 barriere** con **durabilità (health)**: quando colpite dai nemici perdono HP fino a sparire.

- **Sfondo stellato animato** (100 stelle) per dare profondità alla scena.

- **Fine gioco**:

&nbsp; - **Sconfitta** se HP del giocatore ≤ 0

&nbsp; - **Sconfitta** se gli alieni scendono fino alla linea del giocatore

&nbsp; - **Vittoria** se tutti gli alieni vengono eliminati

- **Restart** tramite pulsante, con reset completo di variabili e oggetti di gioco.



## Scelte di sviluppo (con motivazione)

- **Grafica semplificata a rettangoli (`fillRect`)**  

&nbsp; Scelta volutamente leggera per ricordare un ambiente retrò e semplice.



- **Collisioni**  

&nbsp; Le collisioni tra proiettili, alieni, barriere e player sono controllate con sovrapposizione di rettangoli: semplice e veloce.



- **Variabili principali centralizzate** (dimensioni, velocità, righe/colonne, HP, ecc.)  

&nbsp; Permette di bilanciare facilmente la difficoltà e modificare rapidamente il comportamento del gioco.



- **Gestione input con `keydown/keyup`**  

&nbsp; Movimento fluido (tasto tenuto premuto) e controllo immediato della navicella, separando “pressione” e “rilascio”.



- **Limitazione del fuoco del giocatore a 1 proiettile**  

&nbsp; Riduce lo “spam” e rende il gameplay più vicino allo stile classico, aumentando la necessità di timing.



- **Barriere con opacità proporzionale alla vita (`rgba(..., health/10)`)**  

&nbsp; Feedback visivo immediato: l’utente capisce a colpo d’occhio quanto una barriera è “danneggiata”.



## Struttura del progetto (tipica)

- `index.html` → struttura pagina, HUD, canvas e pulsante restart

- `style.css` → stile grafico (tema scuro, colori retrò, HUD, messaggi)

- `app.js` → logica del gioco (loop, input, collisioni, spawn proiettili, win/lose, restart)



## Come avviare

1. Apri `index.html` con un browser.

2. Gioca con frecce e spazio.

3. Premi **restart** per ricominciare.



## Possibili miglioramenti futuri

- **Creazione di un sistema di punteggio più efficiente**: fare in modo che ogni strato di alieni abbia il proprio punteggio.

- **Sistema livelli/difficoltà**: aumento progressivo di `alienSpeed`, frequenza di sparo, nuove ondate e bonus.

- **Modifica dello shape di alieni e player**: creare delle vere e proprie navicelle

- **Distruzione delle barriere**: al posto di farle sparire piano piano, creare un sistema che ad ogni colpo, nemico e non, le distrugge progressivamente

