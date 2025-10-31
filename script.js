let cars = [
  {
    title: "تويوتا كورولا 2018",
    price: 6500000,
    location: "بغداد",
    type: "صالون",
    description: "حالة ممتازة، 80,000 كم، لون أسود",
    image: "https://via.placeholder.com/400x200/000000/FFD700?text=Toyota+Corolla",
    contact: "https://wa.me/9647746881475",
    phone: "07746881475"
  },
  {
    title: "هيونداي توسان 2019",
    price: 12000000,
    location: "أربيل",
    type: "SUV",
    description: "حالة جيدة، 60,000 كم، لون أسود",
    image: "https://via.placeholder.com/400x200/000000/FFD700?text=Hyundai+Tucson",
    contact: "https://wa.me/9647746881475",
    phone: "07746881475"
  },
  {
    title: "نيسان نافارا 2017",
    price: 10000000,
    location: "البصرة",
    type: "بيك أب",
    description: "مستعمل بحذر، 90,000 كم، لون أسود",
    image: "https://via.placeholder.com/400x200/000000/FFD700?text=Nissan+Navara",
    contact: "https://wa.me/9647746881475",
    phone: "07746881475"
  }
];

function displayCars(typeFilter = "", sortFilter = "") {
  const carList = document.getElementById("car-list");
  carList.innerHTML = "";

  let filteredCars = cars.filter(car => (typeFilter === "" || car.type === typeFilter));

  if(sortFilter === "asc") filteredCars.sort((a,b)=> a.price - b.price);
  else if(sortFilter === "desc") filteredCars.sort((a,b)=> b.price - a.price);

  filteredCars.forEach(car => {
    const template = document.getElementById("car-template");
    const clone = template.content.cloneNode(true);

    clone.querySelector("img").src = car.image;
    clone.querySelector(".car-title").textContent = car.title;
    clone.querySelector(".car-price").textContent = car.price.toLocaleString() + " د.ع";
    clone.querySelector(".car-location").textContent = "المحافظة: " + car.location;
    clone.querySelector(".car-type").textContent = "النوع: " + car.type;
    clone.querySelector(".car-description").textContent = car.description;
    clone.querySelector(".contact-btn").href = car.contact;
    clone.querySelector(".call-btn").href = "tel:" + car.phone;

    carList.appendChild(clone);
  });
}

displayCars();

document.getElementById("typeFilter").addEventListener("change", e => {
  displayCars(e.target.value, document.getElementById("sortFilter").value);
});

document.getElementById("sortFilter").addEventListener("change", e => {
  displayCars(document.getElementById("typeFilter").value, e.target.value);
});

document.getElementById("addCarForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("newTitle").value;
  const price = parseInt(document.getElementById("newPrice").value);
  const location = document.getElementById("newLocation").value;
  const type = document.getElementById("newType").value;
  const description = document.getElementById("newDescription").value;
  const contactInput = document.getElementById("newContact").value;
  const phone = contactInput.replace(/\D/g,''); 
  const imageFile = document.getElementById("newImageFile").files[0];

  if(!imageFile) {
    alert("يرجى اختيار صورة للسيارة!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(event) {
    const imageUrl = event.target.result;

    const newCar = {
      title,
      price,
      location,
      type,
      description,
      image: imageUrl,
      contact: "https://wa.me/964" + phone.replace(/^0/, ""),
      phone
    };

    cars.push(newCar);
    displayCars(document.getElementById("typeFilter").value, document.getElementById("sortFilter").value);
    document.getElementById("addCarForm").reset();
  };

  reader.readAsDataURL(imageFile);
});
