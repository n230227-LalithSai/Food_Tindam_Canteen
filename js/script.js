const canteenName="Food_Tindam";
const gstRate=5;
const discountRate=10;
let cart=[];

const typewriter=new Typewriter(document.querySelector("#typewriter"),{
    loop:true,
    delay:60,
    deleteSpeed:30
});

typewriter.typeString("Your Campus Canteen!").pauseFor(1500).deleteAll()
.typeString("Your Favourite Food!").pauseFor(1500).deleteAll()
.typeString("Fresh Food!Visit Again").pauseFor(1500).deleteAll().start()

const foods=[
    {name:"Veg Fried Rice",price:80,image:"images/veg-fried-rice.jpg"},
    {name:"Chicken Biryani",price:150,image:"images/chicken-biryani.jpg"},
    {name:"Masala Dosa",price:60,image:"images/Masala-Dosa.jpg"},
    {name:"Sandwich",price:50,image:"images/Sandwich.jpg"},
    {name:"Fresh Juice",price:40,image:"images/Fresh_Juice.jpg"},
    {name:"Samantha Sambar",price:50,image:"images/sambar.jpg"},
    {name:"Balayya Babu Biryani",price:325,image:"images/Balayya_Biryani.jpg"},
    {name:"Mahesh Babu Mutton Curry",price:200,image:"images/Mutton_curry.jpg"},
    {name:"Chiranjeevi Ration Rice",price:10,image:"images/Rice.jpg"},
    {name:"Nagarajuna Noodles",price:70,image:"images/Noodles.jpg"}
];

function displayFoods(items=foods){
    const menu=document.getElementById("foodMenu");
    menu.innerHTML="";
    items.forEach(food=>{
        const card=document.createElement("div");
        card.className="food-card";
        card.innerHTML=`
            <img src="${food.image}" alt="${food.name}" class="food-image">
            <h3>${food.name}</h3>
            <p>₹${food.price}</p>
            <button class="add-btn">Add to Cart</button>
        `;
        card.querySelector(".add-btn").addEventListener("click",function(){
        addToCart(food.name,1);
    });
    card.addEventListener("dblclick",function(){
    alert(food.name+" - ₹"+food.price);
    });
    menu.appendChild(card);
    });

    VanillaTilt.init(
        document.querySelectorAll(".food-card"),
        {max:12,speed:400,glare:true,"max-glare":0.4,scale:1.03}
    );
}

function calculateTotal(price,quantity){
    return price*quantity;
}
const calculateGST=function(amount){
    return amount*gstRate/100;
};

const calculateDiscount=amount=>amount*discountRate/100;
function addToCart(name,quantity){
let item=cart.find(food=>food.name===name);
if(item){
    item.quantity+=quantity;
}
else{
    let food=foods.find(food=>food.name===name);
    cart.push({...food,quantity:quantity});
}
    updateCart();
    document.getElementById("cartItems").dispatchEvent(new Event("itemAdded"));
}
function updateQuantity(name,change){
    let item=cart.find(food=>food.name===name);
    if(item){
        item.quantity+=change;
        if(item.quantity<=0){
            removeItem(name);
        return;
    }
}
    updateCart();
}
function removeItem(name){
    cart=cart.filter(food=>food.name!==name);
    updateCart();
}

function updateCart(){
    const cartItems=document.getElementById("cartItems");
    cartItems.innerHTML="";
    if(cart.length===0){
    cartItems.innerHTML='<tr><td colspan="5">Your cart is empty.</td></tr>';
}

cart.forEach(food=>{
    let subtotal=calculateTotal(food.price,food.quantity);
    let row=document.createElement("tr");
    row.innerHTML=`<td>${food.name}</td><td>₹${food.price}</td><td><button class="quantity-btn decrease">-</button>${food.quantity}<button class="quantity-btn increase">+</button></td><td>₹${subtotal}</td><td><button class="remove-btn">Remove</button></td>`;
    row.querySelector(".decrease").addEventListener("click",()=>updateQuantity(food.name,-1));
    row.querySelector(".increase").addEventListener("click",()=>updateQuantity(food.name,1));
    row.querySelector(".remove-btn").addEventListener("click",()=>removeItem(food.name));
    cartItems.appendChild(row);
});

let subtotal=cart.reduce((total,food)=>total+calculateTotal(food.price,food.quantity),0);
let gst=calculateGST(subtotal);
let discount=calculateDiscount(subtotal);
let finalTotal=subtotal+gst-discount;
document.getElementById("subtotal").innerHTML="₹"+subtotal.toFixed(2);
document.getElementById("gst").innerHTML="₹"+gst.toFixed(2);
document.getElementById("discount").innerHTML="₹"+discount.toFixed(2);
document.getElementById("finalTotal").innerHTML="₹"+finalTotal.toFixed(2);
}

function clearCart(){
    cart=[];
    updateCart();
    document.getElementById("orderOutput").innerHTML="Cart cleared successfully!";
}

particlesJS("particles-js",{
    particles:{
        number:{
            value:60,
            density:{
                enable:true,
                value_area:800
            }
        },
        color:{
            value:"#ffcf8b"
        },
        shape:{
            type:"circle"
        },
        opacity:{
            value:0.5
        },
        size:{
            value:3,
            random:true
        },
        line_linked:{
            enable:true,
            distance:150,
            color:"#ffffff",
            opacity:0.3,
            width:1
        },
        move:{
            enable:true,
            speed:2,
            direction:"none",
            random:false,
            straight:false,
            out_mode:"out"
        }
    },
    interactivity:{
        detect_on:"canvas",
        events:{
            onhover:{
                enable:true,
                mode:"grab"
            },
            onclick:{
                enable:true,
                mode:"push"
            },

            resize:true
        },
        modes:{
            grab:{
                distance:140,
                line_linked:{
                    opacity:0.8
                }
            },
            push:{
                particles_nb:4
            }
        }
    },
    retina_detect:true
});

document.getElementById("searchFood").addEventListener("input",function(){
    let search=this.value.toLowerCase();
    let filtered=foods.filter(food=>food.name.toLowerCase().includes(search));
    displayFoods(filtered);
});

document.getElementById("searchFood").addEventListener("keyup",function(){
    console.log("Search:",this.value);
});

document.getElementById("cartItems").addEventListener("itemAdded",function(){
    console.log("Cart updated");
});

document.getElementById("orderBtn").addEventListener("click",function(){
    if(cart.length===0){
    alert("Please add food items to your cart!");
    return;
}

let customerName=prompt("Enter your name:");
    if(customerName===null||customerName.trim()===""){
    alert("Please enter your name!");
    return;
}

let result=confirm("Hello "+customerName+"! Do you want to place your order?");

if(result){
    let total=document.getElementById("finalTotal").innerHTML;
    let orderId=Math.floor(1000+Math.random()*9000);
    document.getElementById("orderOutput").innerHTML="Order placed successfully!<br>Customer: "+customerName+"<br>Order ID: "+orderId+"<br>Final Amount: "+total;
    alert("Thank you "+customerName+"! Your order has been placed successfully!");
    document.dispatchEvent(new CustomEvent("orderPlaced",{detail:{orderId:orderId,status:"Success"}}));
    cart=[];
    updateCart();
}else{
    document.getElementById("orderOutput").innerHTML="Order cancelled!";
    }
});

document.addEventListener("orderPlaced",function(event){
    console.log("Order ID:",event.detail.orderId);
    console.log("Status:",event.detail.status);
});

(function(){
    displayFoods();
    updateCart();
    console.log(canteenName+" Application Initialized");
})();
