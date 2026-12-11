import { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Cart() {
  const { items, removeItemFromCart, buyItems } = useContext(CartContext)
  const [showPopup, setShowPopup] = useState(false)
  const [message, setMessage] = useState("")

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    document.title = `Cart (${totalItems})`
  }, [totalItems])

  useEffect(() => {
    if (totalItems === 0) {
      setShowPopup(false)
      return
    }
    setShowPopup(true)
    const timer = setTimeout(() => setShowPopup(false), 3000)
    return () => clearTimeout(timer)
  }, [totalItems])

  function handleBuy() {
    buyItems()
    setMessage("Thank you! Your order has been placed.")
    setTimeout(() => setMessage(""), 3000)
  }

  return (
    <div className="shopping-cart">
      <h2>Shopping Cart</h2>

      {showPopup && <div className="popup">You have {totalItems} items in your cart</div>}
      {message !== "" && <div className="popup">{message}</div>}

      {items.length === 0 && <p>Cart is empty</p>}

      {items.map((item) => (
        <p key={item.id}>
          <b>{item.name}</b> {item.quantity > 1 && `x${item.quantity}`} - €{(item.price * item.quantity).toFixed(2)}{" "}
          <button onClick={() => removeItemFromCart(item.id)}>Remove</button>
        </p>
      ))}

      <h3>Total: €{total.toFixed(2)}</h3>

      {items.length > 0 && <button className="buy-btn" onClick={handleBuy}>Buy Now</button>}
    </div>
  )
}

export default Cart