arr = [
    {
        "uid": 1,
        "image_url": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
        "is_Liked": false,
        "is_veg": true,
        "name": "Pizza Point",
        "rating": 4.5,
        "estimated_delivery": "30 mins",
        "menu": [
            { item: "Cheese Pizza", price: 200 },
            { item: "Farmhouse Pizza", price: 300 },
            {item: "Margherita", price:100},
            {item: "corn & capsicum", price:220},
            {item: "onion Pizza", price:250},
            {item: "cheese bust", price:400},
            {item: "corn & cheese", price:350},

        ],
        "offer": {
    "type": "Flat",
    "value": 1,
    "text": "Buy 1 Get 1 Free"
}
    },
    {
        "uid": 2,
        "image_url": "https://images.unsplash.com/photo-1550547660-d9450f859349",
        "is_Liked": true,
        "is_veg": false,
        "name": "Burger Hub",
        "rating": 4.2,
        "estimated_delivery": "25 mins",
         "menu": [
            { item: "Veg Burger", price: 100 },
            { item: "Chicken Burger", price: 150 },
            { item:"double tikki", price: 75},
            {item: "tandoori burger", price:160},
            {item: "chicken tandoori burger", price:180},
            {item: "jumbo burger", price:190},
            {item: "premium veg burger", price:100},
        ],
        "offer": {
    "type": "flat",
    "value": 100,
    "text": "₹100 OFF on orders above ₹299"
}
    },
    {
        "uid": 3,
        "image_url": "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
        "is_Liked": false,
        "is_veg": true,
        "name": "Green Bites",
        "rating": 4.4,
        "estimated_delivery": "28 mins",
        "menu": [
            { item: "Thali(2 veg.,2 roti, ryta,salad)", price: 250 },
            { item: "panner tikka", price: 100 },
            { item:"veg noodles", price:120},
            {item: "Pasta(white/red)", price:125},
            {item: "Momos", price:90},
            {item: "burger", price:190},
            {item: "premium veg burger", price:100},
        ],
        "offer": {
        "type": "percent",
        "value": 50,
        "text": "50% OFF up to ₹100"
    }
    },
    {
        "uid": 4,
        "image_url": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
        "is_Liked": false,
        "is_veg": false,
        "name": "Chicken House",
        "rating": 4.1,
        "estimated_delivery": "10 mins",
        "menu": [
            { item: "non-veg biryani", price: 100 },
            { item: "Chicken Burger", price: 150 },
            { item:"chicken curry", price: 75},
            {item: "Butter chicken", price:160},
            {item: "chicken Tikka masala", price:180},
            {item: "Mutton", price:190},
            {item: "Eggs Dishes", price:100},
        ],

    },
    {
        "uid": 5,
        "image_url": "https://www.foodandwine.com/thmb/fjNakOY7IcuvZac1hR3JcSo7vzI=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/FAW-recipes-pasta-sausage-basil-and-mustard-hero-06-cfd1c0a2989e474ea7e574a38182bbee.jpg",
        "is_Liked": false,
        "is_veg": true,
        "name": "Hungries",
        "rating": 3.9,
        "estimated_delivery": "15 mins",
        "menu": [
            { item: "Veg Burger", price: 100 },
            { item: "Soup", price: 150 },
            { item:"fries", price: 75},
            {item: "wraps", price:160},
            {item: "Grilled sandwiches", price:180},
            {item: "zinngy parcel", price:60},
            {item: "Tacos", price:100},
        ]
    },
    {
        "uid": 6,
        "image_url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMFUQWUr_5SKpmX24mZIWpQAYKj5iCJ9p7fA&s",
        "is_Liked": false,
        "is_veg": true,
        "name": "South Circle",
        "rating": 4.0,
        "estimated_delivery": "40 mins",
        "menu": [
            { item: "Plain dosa", price: 100 },
            { item: "Masala Dosa", price: 120 },
            { item:"Paneer dosa", price: 150},
            {item: "Onion dosa", price:140},
            {item: "Idli", price:80},
            {item: "Vada", price:100},
            {item: "premium veg burger", price:100},
        ]
    },
    {
        "uid": 7,
        "image_url": "https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/3adb83ea576eef92502c736a209546b4",
        "is_Liked": false,
        "is_veg": true,
        "name": "Cake Hub",
        "rating": 4.3,
        "estimated_delivery": "33 mins",
        "menu": [
            { item: "Strawberry Cake", price: 500 },
            { item: "Chocolate Cake", price: 450 },
            { item:"pineapple cake ", price: 475},
            {item: "Butterscotch cake", price:660},
            {item: "swiss roll", price:180},
            {item: "chocolate truffle pastry", price:90},
            {item: "cupcake", price:100},
        ]
    },
    {
        "uid": 8,
        "image_url": "https://c.ndtvimg.com/2021-04/umk8i7ko_pasta_625x300_01_April_21.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=675",
        "is_Liked": false,
        "is_veg": false,
        "name": "Italian Store",
        "rating": 4.1,
        "estimated_delivery": "30 mins",
        "menu": [
            { item: "Veg Burger", price: 100 },
            { item: "Soup", price: 150 },
            { item:"fries", price: 75},
            {item: "wraps", price:160},
            {item: "Grilled sandwiches", price:180},
            {item: "zinngy parcel", price:60},
            {item: "Tacos", price:100},
        ]
        
    },
    {
        "uid": 9,
        "image_url": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/ryhwyhcnrpbsgj4qw9em",
        "is_Liked": false,
        "is_veg": true,
        "name": "Chai Nagri",
        "rating": 4.0,
        "estimated_delivery": "50 mins",
        "menu": [
            { item: "Burger", price: 100 },
            { item: "rolls", price: 150 },
            { item:"fries", price: 75},
            {item: "Chai", price:60},
            {item: "Grilled sandwiches", price:180},
            {item: "zinngy parcel", price:60},
            {item: "Tacos", price:100},
        ]
    },
    {
        "uid": 10,
        "image_url": "https://static.vecteezy.com/system/resources/thumbnails/048/341/350/small/among-the-spiciest-non-vegetarian-foods-is-tandoori-chicken-photo.jpg",
        "is_Liked": false,
        "is_veg": false,
        "name": "Venkys",
        "rating": 3.9,
        "estimated_delivery": "22 mins",
        "menu": [
            { item: "Veg Burger", price: 100 },
            { item: "Soup", price: 150 },
            { item:"fries", price: 75},
            {item: "wraps", price:160},
            {item: "Grilled sandwiches", price:180},
            {item: "zinngy parcel", price:60},
            {item: "Tacos", price:100},
        ]
    }
]

function populate(s) {
    let products = []
    if(s==""){
        products = [...arr]
    }
    else {
        for(let i = 0;i<arr.length;i++){
            if(arr[i]["name"].toLowerCase().includes(s.toLowerCase())){
                products.push(arr[i])
            }
        }
    }
    let dv = document.getElementById("main")
    dv.innerHTML = ''
    for (let x = 0; x < products.length; x++) {
        let scrpt = `
        
        <a href="#" onclick="openMenu(${products[x]["uid"]})" class="restaurant">
            <div class="imgbox">
                <img src="${products[x]["image_url"]}">
                <span class="veg">${products[x]["is_veg"]?"🟢":"🔴"}</span>
                <span class="fav">${products[x]["is_Liked"]?"❤️":" "}</span>
            </div>
            <h3>${products[x]["name"]}</h3>
            <p>⭐${products[x]["rating"]}</p>
            <p class="info">${products[x]["estimated_delivery"]}</p>
        </a>`
        dv.insertAdjacentHTML("beforeend", scrpt)
    }
}

populate("");
function openMenu(id) {
    
    document.getElementById("home").style.display = "none";
    document.getElementById("about").style.display = "none";

    // menu show
    document.getElementById("menuPage").style.display = "block";

    // find restaurant
    let restaurant = arr.find(r => r.uid == id);

    // set name
    document.getElementById("resName").innerText = restaurant.name;

    // show menu
    let container = document.getElementById("menuContainer");
    container.innerHTML = "";

    restaurant.menu.forEach(item => {
        let card = `
    <div class="menuItem">
        <img src="${restaurant.image_url}" style="width:100%; height:120px; object-fit:cover; border-radius:10px;">
        <h3>${item.item}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${item.item}', ${item.price})">Add to Cart</button>
    </div>
`;
        container.insertAdjacentHTML("beforeend", card);
    });
}

// back button
function goBack() {
    document.getElementById("menuPage").style.display = "none";
    document.getElementById("home").style.display = "block";
    document.getElementById("about").style.display = "block";
}
// show filter buttons
function showFilters() {

    // home hide
    document.getElementById("home").style.display = "none";
    document.getElementById("about").style.display = "none";

    // menu bhi band ho (safe)
    document.getElementById("menuPage").style.display = "none";

    // filters show
    document.getElementById("filters").style.display = "block";
}

// filter logic
function filterFood(type) {

    let filtered = [];

    if(type === "All") {
        filtered = [...arr];
    } else {
        for(let i=0; i<arr.length; i++) {
            let menu = arr[i].menu;

            for(let j=0; j<menu.length; j++) {
                if(menu[j].item.toLowerCase().includes(type.toLowerCase())) {
                    filtered.push(arr[i]);
                    break;
                }
            }
        }
    }

    displayFiltered(filtered);
    document.getElementById("filters").style.display = "none";
document.getElementById("home").style.display = "block";
}


// display filtered restaurants
function displayFiltered(list) {
    
    let dv = document.getElementById("main");
    dv.innerHTML = "";

    for (let x = 0; x < list.length; x++) {
        let scrpt = `
<a href="#" onclick="openMenu(${list[x].uid})" class="restaurant">
    <div class="imgbox">
        <img src="${list[x].image_url}">
        <span class="veg">${list[x].is_veg?"🟢":"🔴"}</span>
        ${list[x].offer ? `<span class="offerTag">${list[x].offer.text}</span>` : ""}
    </div>
    <h3>${list[x].name}</h3>
    <p>⭐${list[x].rating}</p>
</a>`;
        
        dv.insertAdjacentHTML("beforeend", scrpt);
    }
}
function closeFilters() {
    document.getElementById("filters").style.display = "none";
    document.getElementById("home").style.display = "block";
    document.getElementById("about").style.display = "block";
}
function showOffers() {

    let offers = arr.filter(r => r.offer); // only those having offer

    displayFiltered(offers);

    document.getElementById("filters").style.display = "none";
}
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        alert("Location not supported");
    }
}

function showPosition(position) {
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;

    alert("Your location:\nLatitude: " + lat + "\nLongitude: " + lon);
}
let cart = [];
function addToCart(name, price) {
    cart.push({ name, price });
    alert(name + " added to cart 🛒");
}
function openCart() {

    document.getElementById("home").style.display = "none";
    document.getElementById("menuPage").style.display = "none";
    document.getElementById("about").style.display = "none";

    document.getElementById("cartPage").style.display = "block";

    let container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    cart.forEach(c => {
        total += c.price;

        container.innerHTML += `
        <div class="cartItem">
            <span>${c.name}</span>
            <span>₹${c.price}</span>
        </div>`;
    });

    container.innerHTML += `<h3>Total: ₹${total}</h3>`;
}
function closeCart() {
    document.getElementById("cartPage").style.display = "none";
    document.getElementById("home").style.display = "block";
}
function placeOrder() {
    alert("Order placed successfully 🎉");
    cart = [];
    closeCart();
}