import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Product({ product }) {
  const { items, addItemToCart } = useContext(CartContext)

  const cartItem = items.find((item) => item.id === product.id)
  const inCart = cartItem ? cartItem.quantity : 0
  const left = product.stock - inCart

  return (
    <div className="product">
      <img src={product.image} alt={product.name} />
      <p><b>{product.name}</b></p>
      <p><b>€{product.price.toFixed(2)}</b></p>
      <p><b>{product.category}</b></p>
      <p className={left > 0 ? "stock in-stock" : "stock out-of-stock"}>
        {left > 0 ? `In stock: ${left}` : "Out of stock"}
      </p>
      <button onClick={() => addItemToCart(product)} disabled={left === 0}>
        {left > 0 ? "Add to Cart" : "Sold Out"}
      </button>
    </div>
  )
}

export default Product