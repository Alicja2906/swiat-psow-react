
import Gallery from "./Gallery";

function DogSection({ dog, isFavorite, onToggleFavorite }) {
  return (
    <section id={dog.id}>
      <div className="rasa">
        <h2>{dog.name}</h2>

        <p>{dog.description}</p>

        <button onClick={onToggleFavorite}>
          {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
        </button>

        <Gallery images={dog.images} />
      </div>
    </section>
  );
}

export default DogSection;
