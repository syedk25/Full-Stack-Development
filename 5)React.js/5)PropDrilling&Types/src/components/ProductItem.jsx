import ProductDetails from "./ProductDetails";

function ProductItem({ products }) {
  return (
    <div>
      <ProductDetails
        name={products.name}
        price={products.price}
        description={products.description}
      />
    </div>
  );
}

export default ProductItem;
