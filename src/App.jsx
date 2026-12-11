import { useState, useContext } from 'react'
import { CartContext } from './context/CartContext.jsx'
import ProductList from './components/ProductList.jsx'
import Cart from './components/Cart.jsx'
import Statistics from './components/Statistics.jsx'
import './App.css'

const categories = ["Electronics", "Games", "Clothing"]

function App() {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const { products } = useContext(CartContext)

  const filterProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div>
      <h1>Shopping Cart App</h1>
      <h2>Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-filter">
        {["All", ...categories].map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ProductList products={filterProducts} />
      <Cart />
      <Statistics categories={categories} />
    </div>
  )
}

export default App