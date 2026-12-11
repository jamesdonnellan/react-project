import { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Cart() {
  const { items, total, totalItems, removeItemFromCart, buyItems } = useContext(CartContext)
  const [showPopup, setShowPopup] = useState(false)
  const [message, setMessage] = useState("")
  const [code, setCode] = useState("")
  const [discount, setDiscount] = useState(0)
  const [codeMessage, setCodeMessage] = useState("")

  const discountedTotal = total - (total * discount) / 100

  useEffect(() => {
    document.title = "Cart (" + totalItems + ")"
  }, [totalItems])

  // Whenever the item count changes: show the pop-up for 3 seconds, or if the cart is empty hide it and clear any discount
  useEffect(() => {
    if (totalItems === 0) {
      setShowPopup(false)
      setDiscount(0)
      setCode("")
      setCodeMessage("")
      return
    }
    setShowPopup(true)
    const timer = setTimeout(() => setShowPopup(false), 3000)
    return () => clearTimeout(timer) // cancels the old timer if items change again quickly
  }, [totalItems])

  function handleBuy() {
    buyItems()
    setMessage("Thank you! Your order has been placed.")
    setTimeout(() => setMessage(""), 3000)
  }

  function applyCode() {
    const enteredCode = code.trim().toUpperCase()

    if (enteredCode === "STUDENT10") {
      setDiscount(10)
      setCodeMessage("10% discount applied!")
    } else if (enteredCode === "EMPLOYEE20") {
      setDiscount(20)
      setCodeMessage("20% discount applied!")
    } else {
      setDiscount(0)
      setCodeMessage("Invalid code")
    }
  }

  return (
    <div className="shopping-cart">
      <h2>Shopping Cart</h2>

      {showPopup && totalItems > 0 && <div className="popup">You have {totalItems} items in your cart</div>}
      {message !== "" && <div className="popup">{message}</div>}

      {items.length === 0 && <p>Cart is empty</p>}

      {items.map((item) => (
        <p key={item.id}>
          <b>{item.name}</b> {item.quantity > 1 && "x" + item.quantity} - €{(item.price * item.quantity).toFixed(2)}{" "}
          <button onClick={() => removeItemFromCart(item.id)}>Remove</button>
        </p>
      ))}

      <h3>Total: €{total.toFixed(2)}</h3>

      {discount > 0 && items.length > 0 && (
        <h3 className="discounted-total">After {discount}% off: €{discountedTotal.toFixed(2)}</h3>
      )}

      {items.length > 0 && (
        <div className="discount">
          <input
            type="text"
            placeholder="Discount code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button onClick={applyCode}>Apply</button>
        </div>
      )}

      {codeMessage !== "" && items.length > 0 && (
        <div className={discount > 0 ? "code-message valid" : "code-message invalid"}>{codeMessage}</div>
      )}

      {items.length > 0 && <button className="buy-btn" onClick={handleBuy}>Buy Now</button>}
    </div>
  )
}

export default Cart