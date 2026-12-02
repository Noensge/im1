// =========================================
// HELL / DUNKEL-MODUS
// =========================================

// 1. Beim Öffnen der Seite: Wurde vorher "dunkel" gewählt?
//    Dann sofort den Dunkelmodus einschalten.
if (localStorage.getItem('modus') === 'dunkel') {
    document.body.classList.add('dunkel');
}

// 2. Den runden Knopf in der Kopfzeile suchen
var knopf = document.querySelector('.modus-knopf');

// 3. Beim Klick: zwischen hell und dunkel wechseln
knopf.addEventListener('click', function () {
    document.body.classList.toggle('dunkel');

    // Wahl merken, damit sie auch auf den anderen Seiten gilt
    if (document.body.classList.contains('dunkel')) {
        localStorage.setItem('modus', 'dunkel');
    } else {
        localStorage.setItem('modus', 'hell');
    }
});