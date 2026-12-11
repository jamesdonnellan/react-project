import { useContext } from 'react'
import { CartContext } from '../context/CartContext.jsx'

function Product(props) {
  const { items, addItemToCart } = useContext(CartContext)

  const cartItem = items.find((item) => item.id === props.product.id)
  const inCart = cartItem ? cartItem.quantity : 0
  const left = props.product.stock - inCart

  return (
    <div className="product">
      <img src={props.product.image} alt={props.product.name} />
      <p><b>{props.product.name}</b></p>
      <p><b>€{props.product.price.toFixed(2)}</b></p>
      <p><b>{props.product.category}</b></p>
      <p className={left > 0 ? "stock in-stock" : "stock out-of-stock"}>
        {left > 0 ? "In stock: " + left : "Out of stock"}
      </p>
      <button onClick={() => addItemToCart(props.product)} disabled={left === 0}>
        {left > 0 ? "Add to Cart" : "Sold Out"}
      </button>
    </div>
  )
}

export default Product