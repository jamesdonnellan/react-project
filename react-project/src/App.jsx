import { useState } from 'react'
import laptop from './assets/laptop.jpg'
import ps5 from './assets/ps5.jpg'
import iphone from './assets/iphone.jpg'
import beats from './assets/beats.avif'
import fifa from './assets/fifa.jpg'
import spiderman from './assets/spiderman.png'
import gta6 from './assets/gta6.webp'
import lfc from './assets/lfc.webp'
import gufc from './assets/gufc.webp'
import samsung from './assets/samsung.webp'
import './App.css'

const products = [
  {id: 1, name:"Laptop", price: 599.99, category: "Electronics", image: laptop},
  {id: 2, name:"PS5", price: 649.99, category: "Electronics" , image: ps5},
  {id: 3, name:"iPhone", price: 799.99, category: "Electronics" , image: iphone},
  {id: 4, name:"Samsung", price: 699.99, category: "Electronics" , image: samsung},
  {id: 5, name:"Beats Studio Pro", price: 199.99, category: "Electronics" , image: beats},
  {id: 6, name:"Liverpool FC Jersey", price: 99.99, category: "Clothing" , image: lfc},
  {id: 7, name:"Galway United Jersey", price: 69.99, category: "Clothing" , image: gufc},
  {id: 8, name:"GTA 6", price: 99.99, category: "Games" , image: gta6},
  {id: 9, name:"Spiderman 2", price: 59.99, category: "Games" , image: spiderman},
  {id: 10, name:"FC27", price: 59.99, category: "Games" , image: fifa},
]


function App() {
  const [search, setSearch] = useState("")
  const [items, setItems] = useState([])

  function addItemToCart(product) {  
    setItems([...items, product])
  }

  function removeItemFromCart(index){
    setItems(items.filter((item, i) => i !== index))
  }

  // Only search products whose name includes the search text
  const filterProducts = products.filter((product) => 
    product.name.toLowerCase().includes(search.toLowerCase())
  )
  
  // Statistics
  const total = items.reduce((sum, item) => sum + item.price, 0)
  const categories = ["Electronics", "Games", "Clothing"]
  
  return (
   <div>
      <h1> Shopping Cart App </h1>
      <h2> Products </h2>
      <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)} // onChange = react event that fires whenever the input content changes, e is the event object which holds info, e.target is the element where the event happened, e.target.value is the text currently in the box, setSearch saves the text into the search state
      />

      <div className='product-list'>
      {filterProducts.map((product) => (
        <div className="product" key={product.id}>
          <img src={product.image} alt={product.name} width= "100" />
          <p> <b>{product.name}</b></p> 
          <p> <b>€{product.price.toFixed(2)}</b></p> 
          <p><b>{(product.category)}</b></p> 
          <button onClick={() => addItemToCart(product)}>Add to Cart</button>
          </div>
      ))}
      </div>
      
      <div className='shopping-cart'>
      <h2> Shopping Cart </h2>
      {items.length === 0 && <p>Cart is empty</p>} {/* if the cart is empty, && reads left to right and stops when something is false, so if there is something in the cart itll be false and the message will be hidden */}
      {items.map((item, index) => (
        <p key={index}>
          <b>{item.name}</b> - €{item.price.toFixed(2)}{" "} {/*{""} - Is a blank space after the product so the remove button has space beside the product*/} 
          <button onClick={() => removeItemFromCart(index)}>Remove</button>
          </p>
      ))}
      <h3>Total: €{total.toFixed(2)}</h3>
      </div>

      <div className='cart-stats'>
      <h2> Cart Statistics </h2>
        <p> Total Items: {items.length} </p>
      {categories.map((cat) => ( // loops through each category and creates a p tag for each category
        <p key={cat}>
          {cat}: {items.filter((item) => item.category === cat).length} {/*Keeps the cart items that match the category and counts how many are left*/}
        </p>
      ))}
      </div>
        
   </div>
  )
}

export default App
