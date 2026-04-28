const galleryImages = [
  { id: 1, src: "/food1.jpg", alt: "Food dish one" },
  { id: 2, src: "/food2.jpg", alt: "Food dish two" },
  { id: 3, src: "/food3.jpg", alt: "Food dish three" },

]

function Gallery() {
  return (
    <section id="gallery" className="bg-black py-24 px-6 md:px-10">

      <div className="text-center mb-16">
        <span className="text-yellow-500 text-sm uppercase tracking-widest">
          Our Gallery
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4">
          Food That Speaks
        </h2>
        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
          Every dish is a masterpiece. Every plate tells a story.
        </p>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map(image => (
          <div
            key={image.id}
            className="overflow-hidden rounded-xl group"
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        ))}
      </div>

    </section>
  )
}

export default Gallery