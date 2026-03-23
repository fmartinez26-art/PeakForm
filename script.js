let cart = []

function toggleCart(){

document.getElementById("cartDrawer").classList.toggle("open")

}

function addToCart(name,price){

cart.push({name,price})

updateCart()

}

function updateCart(){

const cartItems=document.getElementById("cart-items")
const cartCount=document.getElementById("cart-count")
const cartTotal=document.getElementById("cart-total")

cartItems.innerHTML=""

let total=0

cart.forEach(item=>{

const li=document.createElement("li")

li.textContent=`${item.name} - $${item.price}`

cartItems.appendChild(li)

total+=item.price

})

cartCount.textContent=cart.length

cartTotal.textContent=total.toFixed(2)

}

function checkout(){

if(cart.length===0){

alert("Your cart is empty")

return

}

alert("Checkout system coming soon!")

}