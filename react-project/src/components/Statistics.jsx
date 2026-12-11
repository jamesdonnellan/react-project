import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Statistics({ categories }) {
  const { items } = useContext(CartContext)

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="cart-stats">
      <h2>Cart Statistics</h2>
      <p>Total Items: {totalItems}</p>
      <p>Total Value: €{total.toFixed(2)}</p>

      {categories.map((cat) => (
        <p key={cat}>
          {cat}: {items.filter((item) => item.category === cat).reduce((sum, item) => sum + item.quantity, 0)}
        </p>
      ))}
    </div>
  )
}

export default Statistics