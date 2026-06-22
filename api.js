async function fetchProducts() {

    const container = document.getElementById("products");
    const template = document.getElementById("product-template");

    try {

        const response =
            await fetch("https://dummyjson.com/products");

        const data =
            await response.json();

        container.innerHTML = "";

        data.products.forEach(product => {

            const clone =
                template.content.cloneNode(true);

            clone.querySelector(".title").textContent =
                product.title;

            clone.querySelector(".price").textContent =
                "$" + product.price;

            clone.querySelector(".image").src =
                product.thumbnail;

            clone.querySelector(".description").textContent =
                product.description;

            clone.querySelector(".product-card")
                .addEventListener("click", () => {

                window.location.href =
                    "product.html?id=" + product.id;

            });

            container.appendChild(clone);
        });

    } catch(error) {
        console.log(error);
    }
}

async function searchProducts() {

    const value =
        document.getElementById("searchInput").value;

    const container =
        document.getElementById("products");

    const template =
        document.getElementById("product-template");

    try {

        const response =
            await fetch(
                `https://dummyjson.com/products/search?q=${value}`
            );

        const data =
            await response.json();

        container.innerHTML = "";

        data.products.forEach(product => {

            const clone =
                template.content.cloneNode(true);

            clone.querySelector(".title").textContent =
                product.title;

            clone.querySelector(".price").textContent =
                "$" + product.price;

            clone.querySelector(".image").src =
                product.thumbnail;

            clone.querySelector(".description").textContent =
                product.description;

            clone.querySelector(".product-card")
                .addEventListener("click", () => {

                window.location.href =
                    "product.html?id=" + product.id;

            });

            container.appendChild(clone);
        });

    } catch(error) {
        console.log(error);
    }
}

fetchProducts();
