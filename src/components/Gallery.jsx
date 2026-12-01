function Gallery({ images }) {
  return (
    <div className="gallery">
      {images.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.alt}
        />
      ))}
    </div>
  );
}

export default Gallery;