const res = await fecth(
	"https://fakestoreapi.com/products/category/women's clothing",
);
const products = await res.json();
console.log(products);

// API.js
async function ambilProdukBaju() {
  const res = await fetch("https://fakestoreapi.com/products/category/men's clothing");
  const products = await res.json();
  return products;
}