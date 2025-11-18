// <!-- Stwórz stronę z polem tekstowym, do którego można wpisać tekst i po kliknięciu przycisku aplikacja wyświetli:-->

// <!-- 1. liczbę znaków - osobno ze spacjami i bez -->
// <!-- 2. liczbę słów -->
// <!-- 3. najdłuższe słowo -->
// <!-- 4. średnią długość słowa -->
// <!-- 5. procent wielkich liter w tekście -->
// <!-- 6. czas czytania, zakładając 200 słów na minutę -->

 

//////////////////////////////////////////////////////
//           GŁÓWNA FUNKCJA ANALIZY TEKSTU          //
//////////////////////////////////////////////////////



function analyzeText() {
    countWords();
    countCharacters();
    countSignsWithoutSpaces();
}




// 1. liczba znaków - osobno ze spacjami i bez
function countSignsWithoutSpaces() {
    const text = document.getElementById("user-input").value;
    const textTrimmed = text.trim();

    let letterCounter = 0;

    for (let i = 0; i < textTrimmed.length; i++) {
        const letter = textTrimmed.charAt(i);
        if (letter !== ' ') {
            letterCounter++;
        }
    }

    document.getElementById("count-signs-without-spaces").innerText = letterCounter;
}


// 2. liczba słów
function countWords() {
    const text = document.getElementById("user-input").value
   const textTrimmed = text.trim()
 const words = textTrimmed.split(" ")

    document.getElementById("count-words").innerText = words.length
    
}

function countCharacters() {
    const textarea = document.getElementById("user-input");
    const text = textarea.value;
    const characterCount = text.length;

    document.getElementById("count-signs-with-spaces").innerText = characterCount;
}
function countReadTime(){
const characterReadPerminute = 200
const minutes = letterCounter /characterReadPerminute
const seconds = minutes *60
console.log (seconds)
document.getElementById("read-time").innerText = seconds
}
    let letterCounter = 0;

    