
if(localStorage.getItem("logged")!=="yes"){
window.location.href="login.html";
}
const products=[
{name:"Apple",price:120,img:"https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"},
{name:"Banana",price:60,img:"https://images.unsplash.com/photo-1574226516831-e1dff420e42e"},
{name:"Orange",price:80,img:"https://images.unsplash.com/photo-1580910051074-7b5c07cc1f0f"},
{name:"Mango",price:150,img:"https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2"},
{name:"Potato",price:30,img:"https://images.unsplash.com/photo-1582515073490-dc6b0c8c6c7a"},
{name:"Tomato",price:40,img:"https://images.unsplash.com/photo-1567306301408-9b74779a11af"}
];
let cart=JSON.parse(localStorage.getItem("cart"))||[];
const div=document.getElementById("products");
let qty=Array(products.length).fill(0.5);

products.forEach((p,i)=>{
div.innerHTML+=`
<div class="card">
<img src="${p.img}">
<h4>${p.name}</h4>
<p>₹${p.price}/kg</p>
<div class="qty-box">
<span class="qty-btn" onclick="dec(${i})">−</span>
<span id="q${i}">0.5</span> kg
<span class="qty-btn" onclick="inc(${i})">+</span>
</div>
<div class="add-btn" onclick="add(${i})">Add to Cart</div>
</div>`;
});

function inc(i){ if(qty[i]<10) qty[i]+=0.5; document.getElementById("q"+i).innerText=qty[i]; }
function dec(i){ if(qty[i]>0.5) qty[i]-=0.5; document.getElementById("q"+i).innerText=qty[i]; }
function add(i){
const p=products[i];
cart.push({name:p.name,price:p.price,qty:qty[i],cost:p.price*qty[i],img:p.img});
localStorage.setItem("cart",JSON.stringify(cart));
alert("Item added to cart");
}


function logout(){
  localStorage.clear();
  window.location.href='login.html';
}
