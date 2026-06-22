async function loadCategories(){

    try{

        let response = await fetch(
            "https://dummyjson.com/products/category-list"
        );

        let data = await response.json();

        let list = document.getElementById("list");

        list.innerHTML = "";

        data.forEach(category => {

            let li = document.createElement("li");

            li.textContent = category;

            list.appendChild(li);

        });

    }
    catch(error){
        console.log(error);
    }
}
