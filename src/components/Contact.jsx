import { useState } from 'react'
import Button from './Button'

const contactDetails = [
  {
    id: 1,
  
    title: "Our Location",
    detail: "123 Culinary Street, Food District, Lagos, Nigeria",
  },
  {
    id: 2,
  
    title: "Phone Number",
    detail: "+234 888 555 8788",
  },
  {
    id: 3,
  
    title: "Email Address",
    detail: "hello@yumhub.com",
  },
  {
    id: 4,
    
    title: "Opening Hours",
    detail: "Mon - Sun: 9:00am - 11:00pm",
  },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all fields')
      return
    }

    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-black text-white px-6 md:px-10 py-24">

     
      <div className="border-t border-b border-zinc-800 py-10 mb-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          {/* Giant heading */}
          <div>
            <p className="text-yellow-500 text-sm uppercase tracking-[0.3em] mb-4">
              Contact Us
            </p>
            <h2 className="text-6xl md:text-8xl font-bold leading-none">
              Let's Talk
            </h2>
            <h2 className="text-6xl md:text-8xl font-bold leading-none text-yellow-500">
              Food.
            </h2>
          </div>

          {/* Right side tagline */}
          <div className="max-w-sm">
            <p className="text-gray-400 text-sm leading-relaxed border-l-2 border-yellow-500 pl-4">
              Whether it's a reservation, a catering inquiry, or just
              a love letter about our pizza our team is always ready
              to make it happen.
            </p>
          </div>

        </div>
      </div>

     
      <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">

       
        <div className="flex-1 flex flex-col gap-10">

          <div className="flex flex-col gap-8">
            {contactDetails.map((item, index) => (
              <div key={item.id} className="flex items-start gap-6 group">

                {/* Number + icon */}
                <div className="flex flex-col items-center gap-2">
                  <span className="text-yellow-500 text-xs font-bold tracking-widest">
                    0{index + 1}
                  </span>
                  <div className="w-px h-8 bg-zinc-800"></div>
                </div>

                {/* Text */}
                <div className="pb-8 border-b border-zinc-800 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-lg">{item.icon}</span>
                    <p className="text-yellow-500 text-xs font-bold uppercase tracking-widest">
                      {item.title}
                    </p>
                  </div>
                  <p className="text-white text-lg font-medium">
                    {item.detail}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>

       
        <div className="flex-1">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center gap-6 border border-yellow-500 rounded-none py-20 px-10">
              <p className="text-yellow-500 text-xs uppercase tracking-widest">Message Received</p>
              <h3 className="text-5xl font-bold text-center">
                Thank You,<br />
                <span className="text-yellow-500">{formData.name}.</span>
              </h3>
              <p className="text-gray-400 text-sm text-center">
                We'll get back to you faster than our pizza gets eaten.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-yellow-500 text-xs uppercase tracking-widest underline underline-offset-4 cursor-pointer mt-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">

              {/* Form heading */}
              <div className="mb-4">
                <h3 className="text-2xl font-bold mb-2">Send a Message</h3>
                <div className="w-12 h-0.5 bg-yellow-500"></div>
              </div>

              {/* Name */}
              <div className="flex flex-col gap-2 border-b border-zinc-800 pb-4">
                <label className="text-xs text-yellow-500 uppercase tracking-widest">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="bg-transparent text-white text-lg placeholder:text-zinc-700 focus:outline-none"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2 border-b border-zinc-800 pb-4">
                <label className="text-xs text-yellow-500 uppercase tracking-widest">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="bg-transparent text-white text-lg placeholder:text-zinc-700 focus:outline-none"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2 border-b border-zinc-800 pb-4">
                <label className="text-xs text-yellow-500 uppercase tracking-widest">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+234 800 000 0000"
                  className="bg-transparent text-white text-lg placeholder:text-zinc-700 focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2 border-b border-zinc-800 pb-4">
                <label className="text-xs text-yellow-500 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={4}
                  className="bg-transparent text-white text-lg placeholder:text-zinc-700 focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <Button label="Send Message →" variant="solid" />
              </div>

            </form>
          )}
        </div>

      </div>
    </section>
  )
}

export default Contact