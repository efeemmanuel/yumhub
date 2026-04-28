import Button from './Button'

function About({ title, subtitle, description }) {
  return (
    <section id="about" className="bg-black text-white px-6 md:px-10 py-24">
      <div className="flex flex-col lg:flex-row items-center gap-12">

        {/* Left side */}
<div className="flex-1 w-full">
  <div className="w-full h-48 md:h-64 lg:h-96 rounded-2xl overflow-hidden">
    <img
      src="/chef.jpg"
      alt="Chef"
      className="w-full h-full object-cover"
    />
  </div>
</div>

        {/* Right side */}
        <div className="flex-1 flex flex-col gap-6 text-center lg:text-left">

          <span className="text-yellow-500 text-sm uppercase tracking-widest">
            About Us
          </span>

          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            {title}
          </h2>

          <p className="text-gray-400 leading-relaxed text-sm">
            {subtitle}
          </p>

          <p className="text-gray-500 leading-relaxed text-sm">
            {description}
          </p>

          <div className="flex justify-center lg:justify-start">
            <Button label="Learn More" />
          </div>

        </div>
      </div>
    </section>
  )
}

export default About