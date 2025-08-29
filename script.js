
const livresAnTestament = ['Genèse', 'Exode', 'Lévitique', 'Nombres', 'Deutéronome', 'Josué', 'Juges', 'Ruth', '1 Samuel', '2 Samuel', '1 Rois', '2 Rois', '1 Chroniques', '2 Chroniques', 'Esdras', 'Néhémie', 'Esther', 'Job', 'Psaumes', 'Proverbes', 'Ecclésiaste', 'Cantique des Cantiques', 'Esaïe', 'Jérémie', 'Lamentations', 'Ezechiel', 'Daniel', 'Osée', 'Joël', 'Amos', 'Abdias', 'Jonas', 'Michée', 'Nahum', 'Habacuc', 'Sophonie', 'Aggée', 'Zacharie', 'Malachie'];
const livresNTestament = ['Matthieu', 'Marc', 'Luc', 'Jean', 'Actes', 'Romains', '1 Corinthiens', '2 Corinthiens', 'Galates', 'Ephésiens', 'Philippiens', 'Colossiens', '1 Thessaloniciens', '2 Thessaloniciens', '1 Timothée', '2 Timothée', 'Tite', 'Philémon', 'Hébreux', 'Jacques', '1 Pierre', '2 Pierre', '1 Jean', '2 Jean', '3 Jean', 'Jude', 'Apocalypse'];

function afficherLivres(livres) {
    const liste = document.getElementById('listeLivres');
    liste.innerHTML = '';
    livres.forEach(livre => {
        const li = document.createElement('li');
        li.textContent = livre;
        liste.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const radioAn = document.getElementById('radioAnTestament');
    const radioN = document.getElementById('radioNTestament');
    if (radioAn && radioN) {
        radioAn.addEventListener('change', function() {
            if (radioAn.checked) {
                afficherLivres(livresAnTestament);
            }
        });
        radioN.addEventListener('change', function() {
            if (radioN.checked) {
                afficherLivres(livresNTestament);
            }
        });
    }
});





