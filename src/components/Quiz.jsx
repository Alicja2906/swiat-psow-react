
import { useState } from "react";

const pytania = [
  {
    pytanie: "Która rasa słynie z długiej, białej sierści?",
    odpowiedzi: ["Maltańczyk", "Beagle", "Pudel miniaturowy"],
    poprawna: 0
  },
  {
    pytanie: "Która rasa ma kręconą sierść i jest bardzo inteligentna?",
    odpowiedzi: ["Beagle", "Pudel miniaturowy", "Maltańczyk"],
    poprawna: 1
  },
  {
    pytanie: "Która rasa należy do psów gończych?",
    odpowiedzi: ["Maltańczyk", "Pudel miniaturowy", "Beagle"],
    poprawna: 2
  },
  {
    pytanie: "Która rasa jest zazwyczaj najmniejsza?",
    odpowiedzi: ["Maltańczyk", "Pudel miniaturowy", "Beagle"],
    poprawna: 0
  },
  {
    pytanie: "Która rasa jest znana z doskonałego węchu?",
    odpowiedzi: ["Beagle", "Pudel miniaturowy", "Maltańczyk"],
    poprawna: 0
  }
];

function Quiz() {
  const [aktualnePytanie, setAktualnePytanie] = useState(0);
  const [punkty, setPunkty] = useState(0);
  const [zakonczony, setZakonczony] = useState(false);

  function sprawdzOdpowiedz(index) {
    if (index === pytania[aktualnePytanie].poprawna) {
      setPunkty(p => p + 1);
    }

    if (aktualnePytanie + 1 < pytania.length) {
      setAktualnePytanie(p => p + 1);
    } else {
      setZakonczony(true);
    }
  }

  function rozpocznijPonownie() {
    setAktualnePytanie(0);
    setPunkty(0);
    setZakonczony(false);
  }

  let ocena = "";

  if (punkty === 5) {
    ocena = "Mistrz wiedzy o psach!";
  } else if (punkty >= 3) {
    ocena = "Bardzo dobrze!";
  } else {
    ocena = "Warto jeszcze poczytać o rasach psów.";
  }

  return (
    <section id="quiz">
      <h2>Quiz o psach</h2>

      {zakonczony ? (
        <div>
          <h3>Quiz zakończony!</h3>
          <p>Twój wynik: {punkty}/5 punktów.</p>
          <p>{ocena}</p>

          <button onClick={rozpocznijPonownie}>
            Rozwiąż ponownie
          </button>
        </div>
      ) : (
        <div>
          <h3>
            Pytanie {aktualnePytanie + 1} z {pytania.length}
          </h3>

          <h3>{pytania[aktualnePytanie].pytanie}</h3>

          <div id="odpowiedzi">
            {pytania[aktualnePytanie].odpowiedzi.map(
              (odpowiedz, index) => (
                <button
                  key={index}
                  onClick={() => sprawdzOdpowiedz(index)}
                >
                  {odpowiedz}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Quiz;
