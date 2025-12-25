const ProductItem = React.memo(({ product, onUpdate }) => {
  console.log(`Renderizando producto: ${product.id}`);

  return (
    <div className="product-item">
      <h3>{product.nombre}</h3>
      <p>Precio: ${product.precio}</p>
      <button onClick={() => onUpdate(product.id)}>
        Actualizar
      </button>
    </div>
  );
});

// Comparación personalizada si es necesario
const ProductItem = React.memo(({ product, onUpdate }) => {
  // Componente
}, (prevProps, nextProps) => {
  // Comparación personalizada
  return prevProps.product.id === nextProps.product.id;
});