function ProductInfo({ product }) {
  return (
    <div>
      <h3>Name: {product.name}</h3>
      <h3>Price: {product.price}</h3>
      <h3>Stock: {product.stock ? "Available" : "Out of stock"}</h3>

      <hr />
    </div>
  );
}

export default ProductInfo;
