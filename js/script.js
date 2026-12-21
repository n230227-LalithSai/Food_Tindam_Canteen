const canteenName="Food_Tindam";
const gstRate=5;
const discountRate=10;
let cart=[];

const foods=[
    {name:"Veg Fried Rice",price:80,icon:"🍚"},
    {name:"Chicken Biryani",price:150,icon:"🐔"},
    {name:"Masala Dosa",price:60,icon:"🥞"},
    {name:"Sandwich",price:50,icon:"🥪"},
    {name:"Fresh Juice",price:40,icon:"🧃"}
];

function displayFoods(items=foods){
    const menu=document.getElementById("foodMenu");
    menu.innerHTML="";
    items.forEach(food=>{
        const card=document.createElement("div");
        card.className="food-card";
        card.innerHTML=`<div class="food-icon">${food.icon}</div><h3>${food.name}</h3><p>₹${food.price}</p><button class="add-btn">Add to Cart</button>`;
        card.querySelector(".add-btn").addEventListener("click",function(){
        addToCart(food.name,1);
    });
    card.addEventListener("dblclick",function(){
    alert(food.name+" - ₹"+food.price);
    });
    menu.appendChild(card);
    });
}

function calculateTotal(price,quantity){
    return price*quantity;
}
