// Wachten tot de DOM volledig is geladen
document.addEventListener('DOMContentLoaded', function() {
    //Elementen ophalen uit de DOM
    const KeuzeComputerElem = document.getElementById('KeuzeComputer');
    const KeuzeSpelerElem = document.getElementById('KeuzeSpeler');
    const Resultaat = document.getElementById('Resultaat');
    const possibleChoices = document.querySelectorAll('button');

    //Variabelen om de keuzes van de speler en computer, evenals het resultaat bij te houden
    let player = '';
    let computer = '';
    let result = '';
    
    //EventListener toevoegen aan elk keuze-button element
    possibleChoices.forEach(function(button) {
        button.addEventListener('click', function(e) {
            //De keuze van de speler vastleggen op basis van de geklikte button
            player = e.target.id;

            //De keuze van de speler weergeven in het bijbehoorde HTML-element
            KeuzeSpelerElem.innerHTML = player;

            //De keuze van de computer genereren en het resultaat berekenen 
            generateKeuzeComputer();
            getResult();
        });
    });


    //Functie om een willekeurige keuze voor de computer te genereren 
    function generateKeuzeComputer() {
        //Een willekeurig getal kiezen tussen 1 en 3
        const randomNum = Math.floor(Math.random() * 3) + 1;

        //De keuze van de computer bepalen op basis van het willekeurige getal
        if (randomNum === 1) {
            computer = 'steen';
        } else if (randomNum === 2) {
            computer = 'papier';
        } else {
            computer = 'schaar';
        }

        //De keuze van de computer weergeven in het bijbehoorde HTML-element
        KeuzeComputerElem.innerHTML = computer;
    }

    //Functie om het resultaat van het spel te berekenen op basis van de keuzes van de speler en computer
    function getResult() {
        if (computer === player) {
            result = 'Gelijkspel!';
        } else if (
            (computer === 'steen' && player === 'papier') ||
            (computer === 'papier' && player === 'schaar') ||
            (computer === 'schaar' && player === 'steen')
        ) {
            result = 'Je hebt gewonnen!';
        } else {
            result = 'Je hebt verloren!';
        }

        //Het resultaat weergeven in het bijbehoorde HTML-element
        Resultaat.innerHTML = result;
    }
})