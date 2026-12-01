import { useState, useEffect } from "react";

import Header from "./components/Header";
import DogSection from "./components/DogSection";
import Quiz from "./components/Quiz";
import ThemeButton from "./components/ThemeButton";
import Footer from "./components/Footer";

import "./App.css";

const psy = [
  {
    id: "maltanczyk",
    name: "Maltańczyk",
    description:
    "Maltańczyk to niewielka rasa psa znana z długiej, białej i jedwabistej sierści. Psy tej rasy są bardzo towarzyskie, przyjazne i mocno przywiązują się do swoich właścicieli. Maltańczyki dobrze odnajdują się w mieszkaniach i są chętnie wybierane przez rodziny oraz osoby starsze. Pomimo małych rozmiarów są energiczne i lubią wspólną zabawę.",
    images: [
  {
    src: `${import.meta.env.BASE_URL}images/maltanczyk1.jfif`,
    alt: "Maltańczyk na kanapie"
  },
  {
    src: `${import.meta.env.BASE_URL}images/maltanczyk2.jfif`,
    alt: "Maltańczyk pod kocem"
  }
]
  },

  {
    id: "pudel",
    name: "Pudel miniaturowy",
    description:
    "Pudel miniaturowy jest rasą cenioną za inteligencję i łatwość szkolenia. Charakteryzuje się kręconą sierścią, która występuje w wielu kolorach. Psy tej rasy są aktywne, chętnie uczą się nowych komend i lubią spędzać czas z ludźmi. Dzięki swojej inteligencji pudle często osiągają bardzo dobre wyniki w psich sportach i konkursach posłuszeństwa.",
    images: [
  {
    src: `${import.meta.env.BASE_URL}images/pudel1.jfif`,
    alt: "Pudel w śniegu"
  },
  {
    src: `${import.meta.env.BASE_URL}images/pudel2.jfif`,
    alt: "Pudel w pokoju"
  }
]
  },

  {
    id: "beagle",
    name: "Beagle",
    description:
    "Beagle to średniej wielkości pies gończy, który słynie z doskonałego węchu i dużej energii. Rasa ta została wyhodowana do tropienia zwierzyny, dlatego beagle uwielbiają spacery i odkrywanie nowych zapachów. Są przyjazne, wesołe i dobrze dogadują się zarówno z ludźmi, jak i innymi psami. Dzięki swojemu pogodnemu usposobieniu są popularnymi psami rodzinnymi.",
    images: [
  {
    src: `${import.meta.env.BASE_URL}images/beagle1.jfif`,
    alt: "Mały beagle"
  },
  {
    src: `${import.meta.env.BASE_URL}images/beagle2.jfif`,
    alt: "Beagle na spacerze"
  }
]
  }
];

function App(){
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const [showTopButton, setShowTopButton] = useState(false);

  function zmienMotyw(){
    setDarkMode(previous => !previous);
  }

  function toggleFavorite(id){
    setFavorites(previous => previous.includes(id) ? previous.filter(item => item !== id):[...previous, id]);
  }

  useEffect(() => {
    function handleScroll(){
      setShowTopButton(window.scrollY > 300);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToTop(){
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <ThemeButton
        darkMode={darkMode}
        onToggle={zmienMotyw}
        />

        <Header />
        <main>
          <section id="opis">
          <h2>O psach</h2>
          <p>
            Psy są jednymi z najpopularniejszych zwierząt
            domowych na świecie. Od tysięcy lat towarzyszą
            człowiekowi jako wierni przyjaciele i pomocnicy.
            Występują w wielu rasach różniących się wyglądem,
            wielkością i charakterem. Psy są inteligentne,
            łatwo uczą się nowych umiejętności i potrafią
            nawiązać silną więź ze swoim opiekunem.
          </p>
        </section>

        <div className="favorites-info">
          Ulubione rasy: {favorites.length}
        </div>

        {psy.map(dog => (
          <DogSection
            key={dog.id}
            dog={dog}
            isFavorite={favorites.includes(dog.id)}
            onToggleFavorite={() => toggleFavorite(dog.id)}
          />
        ))}

        <Quiz />
        </main>

        {showTopButton && (
        <button id="topButton" onClick={scrollToTop}>
          Powrót na górę
        </button>
      )}

      <Footer />
    </div>
  );
}

export default App;