import Product from './Product.jsx'

function ProductList(props) {
  return (
    <div className="product-list">
      {props.products.length === 0 && <p>No products found.</p>}

      {props.products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductList