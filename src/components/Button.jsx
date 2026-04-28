function Button({ label, variant = "outline" }) {
  const base = "px-6 py-3 text-sm transition-all duration-300 cursor-pointer"

  const styles = {
    outline: "bg-transparent border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black",
    solid: "bg-yellow-500 text-black hover:bg-yellow-400",
  }

  return (
    <button className={`${base} ${styles[variant]}`}>
      {label}
    </button>
  )
}

export default Button