import "./ProductCard.css" 

function ProductCard({product}) {
  return (
    <>
    
        <div class="product-card">
            <h3>{product.title}</h3>
            {product.description}
            <p>{product.price}€</p>
        </div>
    </>
  )
}

export default ProductCard;