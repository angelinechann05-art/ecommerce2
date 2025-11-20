const products = [
    {id: 1, name: "POP MART Labubu x PRONOUNCE - Wings Of Fortune Vinyl Plushie", price:389000},
    {id: 2, name: "POP MART ZIMOMO THE MONSTERS Angel In Clouds Vinyl Plushie", price:3544900},
    {id: 3, name: "POP MART LABUBU - Thailand version Good Luck To You VINYL PLUSH", price:299000},
    {id: 4, name: "POP MART LABUBU THE MONSTERS - Let's Checkmate Series Vinyl Plush ", price:349000},
    {id: 5, name: "POP MART LABUBU - TIME TO CHILL Series Vinyl Plush", price:389900},
    {id: 6, name: "POP MART ZIMOMO THE MONSTERS Rhythmic Gymnastics Vinyl Plushie", price:3544900}, 
    {id: 7, name: "POP MART ZIMOMO Let's Checkmate Series - Vinyl Plush Doll", price:3299000},
    {id: 8, name: "POP MART LABUBU ZIMOMO - Fall In Wild Series Vinyl Plush ", price:3349000},
]


let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
