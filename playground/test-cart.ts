// Chạy: node playground/test-cart.ts
import { products } from "../src/data/products.ts";
import { addToCart, updateQuantity, removeFromCart, countItems, calcTotal } from "../src/utils/cart.ts";
import type { CartItem } from "../src/utils/cart.ts";
import { formatPrice } from "../src/utils/format.ts";
import { filterProducts, getCategories, searchByPriceRange, groupByCategory } from "../src/utils/product.ts";

let cart: CartItem[] = [];
cart = addToCart(cart, products[0]);      // Hồng Trà Đài Loan x1
cart = addToCart(cart, products[0], 2);   // Hồng Trà Đài Loan x3
cart = addToCart(cart, products[3]);      // Hồng Trà Vải Thiều x1
console.log("Số sản phẩm:", countItems(cart));
console.log("Tổng tiền:", formatPrice(calcTotal(cart)));

cart = updateQuantity(cart, products[0].id, 1);
cart = removeFromCart(cart, products[3].id);
console.log(cart.map((i) => `${i.product.name} x${i.quantity}`));

console.log("Danh mục:", getCategories(products));
console.log(
    "Trà Sữa, giá tăng dần:",
    filterProducts(products, { category: "Trà Sữa", sort: "asc" }).map((p) => p.name)
);
console.log(
    "Tìm 'sữa', tối đa 30k:",
    filterProducts(products, { keyword: "sữa", maxPrice: 30000 }).map((p) => p.name)
);

// ----- Bài tập về nhà -----
console.log(
    "Giá 24k-29k:",
    searchByPriceRange(products, 24000, 29000).map((p) => p.name)
);
console.log("Số sản phẩm theo danh mục:", groupByCategory(products));