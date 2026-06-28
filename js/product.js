let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productsContainer = document.querySelector(".productsContainer");

const api = "https://api.escuelajs.co/api/v1/products?limit=10&offset=10";

let allProducts = [];




function updateBadge() {
  badge.textcontent = wishlist.length;
}

async function fetchProducts() {
  try {
    const response = await fetch(api);
    const data = await response.json();

    renderProducts(data);
  } catch (error) {
    console.log(error);
  }
}

fetchProducts();
updateBadge()




function renderProducts(products) {
  productsContainer.innerHTML = "";
  allProducts = products;
  Array.isArray(products) &&
    products.forEach((product) => {
      const exists = wishlist.some((item) => item.id === product.id);
      let card = document.createElement("div");

      card.classList.add("card");
      card.className =
        "bg-white flex flex-col gap-4 rounded-xl shadow-md  hover:shadow-xl transition w-[500px] h-[450px] p-10";



      card.innerHTML = `
     <img 
  src="${product.images?.[0] || 'https://via.placeholder.com/300'}"
  alt="${product.title}"
  class="w-full h-60 object-cover"
  onerror="this.src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQPQenKJTzexez3E1uN7qtSwZ8tgPQsVJ9DQ&s'"
/>

      <h3 class="text-xl font-bold text-gray-800 mt-4">${product.title}</h3>

      <p class=" font-bold text-[20px] text-blue-700 mt-2">$${product.price}</p>

      <button 
        onclick="addToWishlist(${product.id})"
        class="mt-4 w-full py-3 rounded-xl text-black font-medium transition duration=300  cursor-pointer
        exists 
        ?"bg-green-500 hover:bg-green-600"
        :"bg-indigo-500 hover:bg-indigo-600"
        
        
     } "
      >
      ${exists ? "Added" : "+ Add to Wishlist"}
      </button>
    `;

      productsContainer.appendChild(card)

    });

}

renderProducts();

async function addToWishlist(id) {
  try {
    const response = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
    const data = await response.json()
    const exists = wishlist.find(item => item.id === data.id)
    if (exists) {
      alert("Already added");
      return;
    }

    wishlist.push(data);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    renderProducts(allProducts);
  
  } catch (error) {
    console.log(error);

  }
}




