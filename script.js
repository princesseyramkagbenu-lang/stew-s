console.log("Welcome to Stew's 🍲");

let cartCount = 0;
const cartText = document.getElementById("cart-count");
const orderButtons = document.querySelectorAll(".btn");

orderButtons.forEach(function(button){
  button.addEventListener("click", function(){
    cartCount++;
    cartText.textContent = "Cart: " + cartCount + " item(s) 🍲";
    alert("Added to cart! You have " + cartCount + " item(s) 🍲");
  });
});

const logo = document.querySelector(".logo");
logo.addEventListener("click", function(){
  alert("Welcome to Stew's! Stew That Hugs You Back ❤️");
});