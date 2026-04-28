import Button from './Button'

function Hero() {
  return (
    <section id="home" className="bg-black text-white min-h-screen flex items-center px-6 md:px-10 pb-20 lg:pb-0">

      <div className="w-full flex flex-col lg:flex-row lg:items-center gap-12">

        {/* Left side */}
        <div className="flex-1">

          {/* Top label */}
          <p className="text-yellow-500 text-sm uppercase tracking-[0.3em] mb-6">
            Welcome to YumHub
          </p>

          {/* Giant editorial heading */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none">
              Flavors
            </h1>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none">
              Unleashed.
            </h1>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-none text-yellow-500">
              Your Escape.
            </h1>
          </div>

          {/* Bottom row — tagline + CTA */}
          <div className="flex flex-col gap-8 border-t border-zinc-800 pt-8">

            <p className="text-gray-400 text-sm leading-relaxed max-w-md border-l-2 border-yellow-500 pl-4">
              Discover a Mosaic of Culinary Excellence. From Farm-Fresh
              Ingredients to Artfully Curated Menus, Where Every Dish Tells
              a Tale of Craftsmanship and Every Moment is a Celebration of Taste.
            </p>

            <div className="flex items-center gap-6">
              <Button label="Discover More" />
              <span className="text-gray-400 text-sm">(888) 555-8788</span>
            </div>

          </div>

        </div>

        {/* Right side with image */}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-full max-w-lg">

           
            <div className="absolute inset-0 rounded-full bg-yellow-500 opacity-5 scale-110"></div>

            
            <div className="absolute inset-0 rounded-full border border-yellow-500 opacity-10 scale-105"></div>

            {/* image */}
            <img
              src="/main.png"
              alt="Signature pizza"
              className="w-full h-[500px] object-cover rounded-2xl relative z-10"
            />

         
            <div className="absolute bottom-6 left-6 z-20 bg-black border border-yellow-500 px-4 py-3 rounded-xl animate-bounce">
            <p className="text-yellow-500 text-xs uppercase tracking-widest mb-1">
              Signature Dish
            </p>
            <p className="text-white text-sm font-bold">
              Chef's Special Pizza
            </p>
          </div>

          </div>
        </div>

      </div>

    </section>
  )
}

export default Hero