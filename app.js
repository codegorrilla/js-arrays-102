export const sayHello = () => {
	console.log("Hello developers");
};

const num = [3, 4, 5, 6, 9];

//reduce
export const getSum = () => {
	const sum = num.reduce((acc, curr) => {
		return acc + curr;
	}, 2);

	console.log(sum);
	console.log(typeof num);
};

//destructuring
const user = {
	name: "Sanjib",
	age: 42,
	location: "Kolkata",
	profession: "Front end React developer",
};

export const myProfile = () => {
	const { name, age, location, profession } = user;
	console.log(name, age, location, profession);

	const list = document.createElement("ul");

	list.innerHTML = `<li>${name}</li><li>${age}</li><li>${location}</li><li>${profession}</li>`;

	document.body.appendChild(list);
};

const socialUser = {
	name: "Sanindie",
	age: 30,
	social: {
		twitter: "https://x.com/CodeGorrilla",
		insta: "https://insta.com/sanindie",
	},
};

export const displaySocialProfile = () => {
	const {
		name,
		age,
		profession = "Not specified",
		social: { twitter, insta },
	} = socialUser;

	console.log(twitter, insta);
};

//filter
const products = [
	{ name: "Motorola Edge 50 ultimate", category: "Smartphone" },
	{ name: "iPhone16", category: "Smartphone" },
	{ name: "Samsung Galaxy S22", category: "Smartphone" },
	{ name: "Macbook Pro", category: "Laptop" },
	{ name: "Asus Vivobook", category: "Laptop" },
	{ name: "Bose Quitecomfort 45", category: "Headphones" },
	{ name: "Sony WH - 100XM4", category: "Headphones" },
	{ name: "iPad Air", category: "Tablet" },
];

//function to filter products based on Search input

export const filterProducts = () => {
	const searchValue = document.getElementById("search").value.toLowerCase();

	//console.log(searchValue);

	const filteredProducts = products.filter((product) => {
		return product.name.toLowerCase().includes(searchValue);
	});

	displayProducts(filteredProducts);
};

const displayProducts = (items) => {
	const productList = document.getElementById("product-list");
	productList.innerHTML = "";

	console.table(items);

	items.forEach((item) => {
		const productCard = document.createElement("li");
		productCard.classList.add("product-card");
		productCard.innerHTML = `<h3>${item.name}</h3><p>${item.category}</p>`;
		productList.appendChild(productCard);
	});
};

//initial display of all products
displayProducts(products);

//in case input is blank
if ((document.getElementById("search").value = "")) {
	displayProducts(products);
}
