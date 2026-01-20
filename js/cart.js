
let cart=JSON.parse(localStorage.getItem("cart"))||[];
let total=0;
const list=document.getElementById("list");
function render(){
list.innerHTML=""; total=0;
cart.forEach((i,index)=>{
total+=i.cost;
list.innerHTML+=`
<div class="cart-row">
<div class="cart-info">
<img src="${i.img}">
<div>
<b>${i.name}</b><br>
Qty: ${i.qty} kg<br>
₹${i.price}/kg → ₹${i.cost}
</div>
</div>
<span class="remove" onclick="removeItem(${index})">Remove</span>
</div>`;
});
document.getElementById("total").innerText=total;
}
function removeItem(i){
cart.splice(i,1);
localStorage.setItem("cart",JSON.stringify(cart));
render();
}
render();
