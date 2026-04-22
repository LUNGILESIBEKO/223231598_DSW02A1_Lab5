const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

const cars = [
    {
        name: "Ford Model T",
        type: "Vintage Car",
        make: "Ford",
        img: "https://cdn.dealeraccelerate.com/sunnyside/1/603/24298/1920x1440/1924-ford-model-t"
    },

    {
        name: "Audi 80 B2",
        type: "Vintage Car",
        make: "Audi",
        img: "https://www.cars-directory.net/pics_specs/car/audi/80/6864/3_big.jpg"
    },

    {
        name: "Toyota Corolla E20",
        type: "Vintage Car",
        make: "Toyota",
        img: "https://assets.carandclassic.com/uploads/cars/toyota/C1748740/1972-toyota-corolla-6687d3bd72643.jpg?ar=16:9&auto=&fit=crop&h=1200&ixlib=php-4.1.0&q=75&w=1200&s=24d32ec8ad707c39abbb4260747a5203"

    },

    {
        name: "BMW 2002",
        type: "Vintage Car",
        make: "BMW",
        img: "https://tse2.mm.bing.net/th/id/OIP.921Gr54s3ecUiWO__v15uQHaE7"
    },

    {
        name: "Mercedes-Benz W123",
        type: "Vintage Car",
        make: "Benz",
        img: "https://cdn.motor-junkie.com/wp-content/uploads/2025/07/mercedes-benz-w123-1024x678.jpg"
    },
    {
        name: "Audi Quattro",
        type: "Vintage Car",
        make: "Audi",
        img: "https://upload.wikimedia.org/wikipedia/commons/4/48/Audi_Quattro.jpg"
    },

    {
        name: "VW Golf Mk1",
        type: "Vintage Car",
        make: "VW",
        img: "https://www.carscoops.com/wp-content/uploads/2019/10/77ad7764-vw-golf-mk1-5-door-0.jpg"
    },

    {
        name: "VW Beetle",
        type: "Vintage Car",
        make: "VW",
        img: "https://upload.wikimedia.org/wikipedia/commons/6/6d/VW_Beetle_1966.jpg"
    },

    // my addition
    {
        name: "Audi 100",
        type: "Vintage Car",
        make: "Audi",
        img: "https://tse3.mm.bing.net/th/id/OIP.EWCFyIkVkNJeWle4Q2yzLgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" 
    },

    {
        name: "Toyota Land Cruiser FJ40",
        type: "Vintage Car",
        make: "Toyota",
        img: "https://tse2.mm.bing.net/th/id/OIP.yK9jiR210VhSjKrWEqct_gHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" 

    }
];

let currentCar;
let correct = 0;
let total = 0;

window.onload = function () {
    loadMakes();
    loadRandomCar();
    document.getElementById("guess-btn").onclick = checkGuess;
};

function loadMakes() {
    const list = document.getElementById("make-list");

    for (let i = 0; i < makes.length; i++) {
        let option = document.createElement("option");
        option.value = makes[i];
        option.textContent = makes[i];
        list.appendChild(option);
    }
}

function loadRandomCar() {
    currentCar = cars[Math.floor(Math.random() * cars.length)];

    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;

    const img = document.getElementById("car-img");
    img.src = currentCar.img;
    img.classList.remove("hidden");

    document.getElementById("guess-btn").disabled = false;
}

function checkGuess() {
    const button = document.getElementById("guess-btn");
    button.disabled = true;

    const guess = document.getElementById("make-list").value;

    if (guess === currentCar.make) {
        correct++;
        document.getElementById("correct").textContent = correct;
    }

    total++;
    document.getElementById("total").textContent = total;

    loadRandomCar();
}