import { useState } from 'react'
import menuData from '../data/menuData'
import MenuItem from './MenuItem'

const categories = ['all', 'meat', 'vegetarian', 'special']

function Menu() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredMenu = activeCategory === 'all'
    ? menuData
    : menuData.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="bg-black text-white px-6 md:px-10 py-24">

      <div className="text-center mb-12">
        <span className="text-yellow-500 text-sm uppercase tracking-widest">
          Our Menu
        </span>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Culinary Creations</h2>
        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
          Explore a tantalizing menu, crafted with passion and precision.
          From starters to desserts, savor a symphony of flavors.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 text-sm capitalize border transition-all duration-300 cursor-pointer
              ${activeCategory === category
                ? 'border-yellow-500 text-yellow-500'
                : 'border-zinc-700 text-gray-400 hover:border-yellow-500 hover:text-yellow-500'
              }`}
          >
            {category}
          </button>
        ))}
      </div>

  
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenu.map(item => (
          <MenuItem
            key={item.id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>

    </section>
  )
}

export default Menu