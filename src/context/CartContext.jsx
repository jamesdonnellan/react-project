import { createContext, useState } from 'react'
import productsData from '../data/products.js'

export const CartContext = createContext()

export function CartProvider(props) {
  const [products, setProducts] = useState(productsData)
  const [items, setItems] = useState([])

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  function addItemToCart(product) {
    const existing = items.find((item) => item.id === product.id)
    const inCart = existing ? existing.quantity : 0

    if (inCart >= product.stock) {
      return
    }

    if (existing) {
      setItems(items.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setItems([...items, { ...product, quantity: 1 }])
    }
  }

  function removeItemFromCart(id) {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    )
    setItems(updatedItems.filter((item) => item.quantity > 0))
  }

  function buyItems() {
    const updatedProducts = products.map((product) => {
      const cartItem = items.find((item) => item.id === product.id)
      return cartItem ? { ...product, stock: product.stock - cartItem.quantity } : product
    })
    setProducts(updatedProducts)
    setItems([])
  }

  return (
    <CartContext.Provider value={{ products, items, total, totalItems, addItemToCart, removeItemFromCart, buyItems }}>
      {props.children}
    </CartContext.Provider>
  )
}