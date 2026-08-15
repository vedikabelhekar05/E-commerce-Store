document.addEventListener("DOMContentLoaded", function () {

    console.log("ShowOrder.js loaded");

    let container = document.getElementById("myOrders");

    console.log(container);

    let orders = JSON.parse(localStorage.getItem("MyOrders")) || [];

    console.log(orders);

    if (!container) {
        alert("Container not found");
        return;
    }

    if (orders.length === 0) {
        container.innerHTML = "<h2>No Orders Yet</h2>";
        return;
    }

    orders.forEach(function(product){

        let div = document.createElement("div");
        div.className = "product";
        div.innerHTML = product;

        container.appendChild(div);

    });

});