
var signbtns = document.querySelector("#signButtons");
var userData = document.querySelector("#userData");
var username = document.querySelector(" #userData #username");
var logout = document.querySelector("#userData #logout");

if(localStorage.getItem("userName")){
   signbtns.remove();
   userData.style.display="flex";
   username.innerHTML=`Hello,${localStorage.getItem("userName")}`;
}

logout.addEventListener("click",function(e){
    e.preventDefault();
    localStorage.setItem("userName","");
    localStorage.setItem("userEmail","");
    localStorage.setItem("password","");
    localStorage.setItem("choosenitems","");
    cartpro=[];
    setTimeout(()=>{
      window.location= "register.html";
    },100);
});


var products = document.querySelector("#products");
let allproducts = [
  {id:0,title:"Sport Shoes",price:300,category:"sportshoes",imgurl:"images/p1.png",quantity:1},
  {id:1,title:"Black Sportswear",price:450,category:"sportshoes",imgurl:"images/p2.png",quantity:1},
  {id:2,title:"Black Half Boot",price:550,category:"halfboots",imgurl:"images/p3.png",quantity:1},
  {id:3,title:"LV Half Boot",price:650,category:"halfboot",imgurl:"images/p4.png",quantity:1},
  {id:4,title:"Max Cushioned Flat",price:400,category:"sportshoes",imgurl:"images/p5.png",quantity:1},
  {id:5,title:"EVA Sole Buckle",price:350,category:"sandals",imgurl:"images/p6.png",quantity:1},
  {id:6,title:"sandal lightweight",price:300,category:"sandals",imgurl:"images/p7.png",quantity:1},
  {id:7,title:"Fabric sandals",price:400,category:"sandals",imgurl:"images/p8.png",quantity:1},
  {id:8,title:"leather half boot",price:555,category:"halfboot",imgurl:"images/p9.png",quantity:1}
];


let cartpro = localStorage.getItem("choosenitems") ? JSON.parse(localStorage.getItem("choosenitems")) : [];
var carticon = document.querySelector(".aboutCart .mycart");
var prod_num = document.querySelector(".prod_num");
var cartdiv = document.querySelector("#addedproducts");
var counter = 0;


function drawitem(productsArray = allproducts){
    products.innerHTML = "";
    productsArray.forEach(item => {
        products.innerHTML += `
        <div class="card p-0 col-lg-3 col-md-4 col-sm-6 mb-3" style="width:360px">
            <img class="card-img-top" style="height: 60%;" src="${item.imgurl}" alt="loading">
            <div class="card-body product_info">
                <h4 class="card-title">${item.title}</h4>
                <p class="card-text">Price : $${item.price}</p>
                <p class="card-text">Categories : ${item.category}</p>
                <div class="reacts">
                    <i class="favor-icon fas fa-heart" data-id="${item.id}" id="favor-icon"></i>
                    <a href="#" class="btn btn-dark addtocart" data-id="${item.id}">Add to cart</a>
                </div>
            </div>
        </div>`;
    });
    updateHearts(productsArray);
}


let likedProducts = JSON.parse(localStorage.getItem("likedProducts")) || [];

function updateHearts(productsArray){
    const hearts = document.querySelectorAll(".favor-icon");
    hearts.forEach((heart,index)=>{
        const product = productsArray[index];
        if(!product) return;

        if(likedProducts.find(p=>p.id===product.id)){
            heart.style.color = "red";
        } else {
            heart.style.color = "black";
        }

        heart.onclick = ()=>{
            const existingIndex = likedProducts.findIndex(p=>p.id===product.id);
            if(existingIndex !== -1){
                likedProducts.splice(existingIndex,1);
                heart.style.color = "black";
            } else {
                likedProducts.push({
                    id: product.id,
                    title: product.title,
                    category: product.category,
                    imgurl: product.imgurl
                });
                heart.style.color = "red";
            }
            localStorage.setItem("likedProducts", JSON.stringify(likedProducts));
        };
    });
}


const searchInput = document.getElementById("search-input");
const searchType = document.getElementById("search-type");
const searchBtn = document.getElementById("search-btn");

function searchProducts(){
    const value = searchInput.value.trim().toLowerCase();
    const type = searchType.value==="name" ? "title" : "category";
    const filtered = allproducts.filter(p => p[type].toLowerCase().includes(value));
    drawitem(filtered);
}

searchInput.addEventListener("input", searchProducts);
searchBtn.addEventListener("click", searchProducts);


products.addEventListener("click",(e)=>{
    if(e.target.classList.contains("addtocart")){
        e.preventDefault();
        const btn = e.target;
        const id = parseInt(btn.getAttribute("data-id"));
        const clickeditem = allproducts.find(item => item.id === id);

      
        let existIndex = cartpro.findIndex(item => item.id === id);

        if(existIndex !== -1){
            cartpro.splice(existIndex,1);
            localStorage.setItem("choosenitems", JSON.stringify(cartpro));
            btn.style.backgroundColor = ""; 
            btn.textContent = "Add to cart";

            
            counter = cartpro.reduce((sum, item) => sum + item.quantity,0);
            prod_num.textContent = counter;

            
            let cartItem = document.querySelector(`.pro-${id}`);
            if(cartItem) cartItem.remove();
        } else {
 
            cartpro.push({...clickeditem});
            localStorage.setItem("choosenitems", JSON.stringify(cartpro));

            btn.style.backgroundColor = "#0d2187";
            btn.textContent = "Remove from Cart";

            counter++;
            prod_num.textContent = counter;

            
            let draw2 = `<div class="pro-${id}" id="cartproduct">
                <div class="holder">
                    <h6>${clickeditem.title}</h6>
                    <button class="addicons" onClick="minus(this, ${clickeditem.price}, ${clickeditem.id})"><i class="fas fa-minus"></i></button>
                    <label>1</label>
                    <button class="addicons" onClick="plus(this, ${clickeditem.price}, ${clickeditem.id})"><i class="fas fa-plus"></i></button>
                </div>
                <p class="item-price">Price : </p>
                <p class="pricevalue">$${clickeditem.price}</p>
            </div>`;
            cartdiv.innerHTML += draw2;
        }
    }
});



function plus(btn,price,id){
    let label = btn.previousElementSibling;
    let content = parseInt(label.textContent);
    label.textContent = content+1;
    counter++;
    prod_num.textContent = counter;
    let parent = btn.parentElement.parentElement;
    let priceupdate = parent.querySelector(".pricevalue");
    priceupdate.textContent = "$"+(price*(content+1));

    let plusitem = cartpro.find(item=>item.id===id);
    plusitem.quantity=parseInt(label.textContent);
    localStorage.setItem("choosenitems", JSON.stringify(cartpro));
}

function minus(btn,price,id){
    let label = btn.nextElementSibling;
    let content = parseInt(label.textContent);
    label.textContent = content-1;
    let index = cartpro.findIndex(item=>item.id===id);

    if(label.textContent<=0){
        btn.parentElement.parentElement.remove();
        cartpro.splice(index,1);
    } else {
        cartpro[index].quantity=parseInt(label.textContent);
    }
    counter--;
    prod_num.textContent = counter;

    let parent = btn.parentElement.parentElement;
    let priceupdate = parent.querySelector(".pricevalue");
    priceupdate.textContent = "$"+(price*parseInt(label.textContent));
    localStorage.setItem("choosenitems", JSON.stringify(cartpro));
}


carticon.addEventListener("click",()=>{
    if(prod_num.textContent!="0"){
        cartdiv.style.display = cartdiv.style.display==="none"?"block":"none";
    }
});


drawitem();
