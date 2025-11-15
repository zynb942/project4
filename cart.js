var Products =JSON.parse( localStorage.getItem("choosenitems") )
var Cartproducts = document.querySelector("#cartproductss")
if(Products){
drawitem(Products)
}
// console.log(Products)

function drawitem (item){
let prods =item.map((i)=>{
return`
<div class="col-lg-5 col-md-6 col-sm-6 d-flex"  id="cart-product">
<div id="pic-holder"><img src="${i.imgurl}" alt="" style="width: 100%; height: 100%;"></div>
<div class="holder2">
<h4>${i.title}</h4>
<p>category :  ${i.category}</p>
<p class="itemprice">Price : $${parseInt(i.price) * i.quantity}</p> 
<button class="addicons"><i class="fas fa-minus"></i></button>
<label>${i.quantity}</label>
<button class="addicons" ><i class="fas fa-plus"></i></button>
<a id="removecart" href="#" class="btn btn-danger mx-5 "  onClick="remove(this , ${i.id})">remove from cart</a>
</div>
</div>`
}

).join("")

Cartproducts.innerHTML = prods;
}

var totalprice = document.querySelector("#totalprice h3")

function calctotal(){let total= Products.reduce((sum,item)=> sum + (item.quantity * item.price),0)
totalprice.innerHTML = "Total Price : $ "+ total+".00";}

calctotal()

function remove(btn ,id){
let grandParent = btn.parentElement.parentElement;
grandParent.remove();
Products = Products.filter(item => item.id !== id);
localStorage.setItem("choosenitems", JSON.stringify(Products));
 calctotal()
}




let likedproducts = JSON.parse(localStorage.getItem("likedProducts")) || [];
let favDiv = document.querySelector(".products-favorite");

function drawFavoriteItems() {
    favDiv.innerHTML = "";

    if(likedproducts.length === 0){
        favDiv.innerHTML = "<p>No favorite products yet.</p>";
        return;
    }

    likedproducts.forEach(item => {
        favDiv.innerHTML += `
        <div class="fav-${item.id}" id="favproduct">
        
                <img src="${item.imgurl}" style="width:100%;height:65%;border-radius:8px 8px 0px 0px">
                <h6>${item.title}</h6>
                <p>Category: ${item.category}</p>
                <i class="favor-icon fas fa-heart" data-id="${item.id}" style="color:red;cursor:pointer;"></i>
    
        </div>`;
    });

    
    const hearts = favDiv.querySelectorAll(".favor-icon");
    hearts.forEach((heart) => {
        heart.onclick = () => {
            const id = parseInt(heart.getAttribute("data-id"));
            likedproducts = likedproducts.filter(p => p.id !== id);
            localStorage.setItem("likedProducts", JSON.stringify(likedproducts));
            drawFavoriteItems();
        };
    });
}

drawFavoriteItems();