const ProductList = ({ products, filter }) => {
  // ✅ Memoizar cálculo costoso
  const productosFiltrados = useMemo(() => {
    console.log('Filtrando productos...');
    return products.filter(product =>
      product.nombre.toLowerCase().includes(filter.toLowerCase())
    );
  }, [products, filter]);

  // ❌ Sin memoización - recalcula en cada render
  const productosSinMemo = products.filter(product =>
    product.nombre.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      {productosFiltrados.map(product => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};