function MyWishlist(button) {

    let product = button.closest(".product");

    if (!product) {
        console.log("Product not found");
        return;
    }

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    wishlist.push(product.innerHTML);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    console.log("Saved Wishlist:", wishlist);

    window.location.href = "MyWishlist.html";
}


window.onload = function () {

    let container = document.getElementById("wishlist");

    if (!container) {
        console.log("Wishlist container not found");
        return;
    }

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    console.log("Loaded Wishlist:", wishlist);


    wishlist.forEach(function(product) {

        container.innerHTML += 
        `<div class="product">${product}</div>`;

    });

};