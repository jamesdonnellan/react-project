import Product from './Product.jsx'

function ProductList({ products }) {
  return (
    <div className="product-list">
      {products.length === 0 && <p>No products found.</p>}

      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductList