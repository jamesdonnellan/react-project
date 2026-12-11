import { createContext, useState } from 'react'
import { products as productsData } from '../data/products.js'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [products, setProducts] = useState(productsData)
  const [items, setItems] = useState([])

  function addItemToCart(product) {
    const existing = items.find((item) => item.id === product.id)
    const inCart = existing ? existing.quantity : 0

    if (inCart >= product.stock) return

    if (existing) {
      setItems(items.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setItems([...items, { ...product, quantity: 1 }])
    }
  }

  function removeItemFromCart(id) {
    setItems(
      items
        .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter((item) => item.quantity > 0)
    )
  }

  function buyItems() {
    setProducts(products.map((product) => {
      const cartItem = items.find((item) => item.id === product.id)
      return cartItem ? { ...product, stock: product.stock - cartItem.quantity } : product
    }))
    setItems([])
  }

  return (
    <CartContext.Provider value={{ products, items, addItemToCart, removeItemFromCart, buyItems }}>
      {children}
    </CartContext.Provider>
  )
}