function buynow(button) {
    alert("Product is added to MyOrder")
    let product = button.closest(".product");

    if(product == null){
        console.log("Product not found");
        return;
    }

    let orders = JSON.parse(localStorage.getItem("MyOrders")) || [];

    orders.push(product.innerHTML);

    localStorage.setItem("MyOrders", JSON.stringify(orders));

    console.log("Saved Orders:", orders);

    window.location.href = "MyOrder.html";
   window.location.href = "payment.html";
}


// Only run this part when myOrders exists
document.addEventListener("DOMContentLoaded", function(){

    let container = document.getElementById("myOrders");

    if(container == null){
        return;   // stops on eproduct.html
    }


    let orders = JSON.parse(localStorage.getItem("MyOrders")) || [];

    console.log("Loaded Orders:", orders);


    if(orders.length === 0){

        container.innerHTML = "<h2>No Orders Yet</h2>";

    }
    else{

        orders.forEach(function(product){

            container.innerHTML += `
            <div class="product">
                ${product}
            </div>
            `;

        });

    }

});