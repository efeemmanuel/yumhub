function MenuItem({ name, description, price, image }) {
  return (
    <div className="flex items-center gap-4 p-4 border border-zinc-800 rounded-xl hover:border-yellow-500 transition-all duration-300 group">

   
      <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

     
      <div className="flex-1">
        <h3 className="text-white font-semibold text-sm mb-1">{name}</h3>
        <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
      </div>

      {/* Price */}
      <div className="text-yellow-500 font-bold text-sm flex-shrink-0">
        ${price}
      </div>

    </div>
  )
}

export default MenuItem