import { useContext, useEffect, useState } from 'react'
import { CartContext } from '../context/CartContext.jsx'

const discountCodes = { STUDENT10: 10, EMPLOYEE20: 20 }

function Cart() {
  const { items, removeItemFromCart, buyItems } = useContext(CartContext)
  const [showPopup, setShowPopup] = useState(false)
  const [message, setMessage] = useState("")
  const [code, setCode] = useState("")
  const [discount, setDiscount] = useState(0)
  const [codeMessage, setCodeMessage] = useState("")

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const discountedTotal = total - (total * discount) / 100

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
    setDiscount(0)
    setCode("")
    setCodeMessage("")
    setMessage("Thank you! Your order has been placed.")
    setTimeout(() => setMessage(""), 3000)
  }

  function applyCode() {
    const percent = discountCodes[code.toUpperCase()]
    if (percent) {
      setDiscount(percent)
      setCodeMessage(`${percent}% discount applied!`)
    } else {
      setDiscount(0)
      setCodeMessage("Invalid code")
    }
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