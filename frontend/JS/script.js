/* RETRIEVE CARS */
const url = 'http://localhost:3000/';

let popular_car_section = document.getElementById('popular-cars');
let recomendation_car_section = document.getElementById('recomendation-car');

/* Get */
fetch(url + 'popular')
    .then(response => response.json())
    .then(data => {
        retrieve_cars(data, popular_car_section, 'popular');
    })
    .catch(error => console.log(error));

fetch(url + 'recomendation')
    .then(response => response.json())
    .then(data => {
        retrieve_cars(data, recomendation_car_section, 'recomendation');
    })
    .catch(error => console.log(error));

/* PATCH */
function patch_car(id, section, updatedData) {
    fetch(url + section + `/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
    })
        .then(response => response.json())
        .then(data => {
            retrieve_cars(data, recomendation_car_section);
        })
        .catch(error => console.log(error));
}

function retrieve_cars(cars, target, section) {

    cars.forEach(car => {

        // Columna
        const col = document.createElement("div");
        col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

        // Card
        const card = document.createElement("div");
        card.className = "card card-item relative h-100";

        // Icono corazón
        // const heartIcon = document.createElement("i");
        // const storageKey = `heart_car_${car.id}`;

        // const storedHeart = localStorage.getItem(storageKey);
        // const isHeartActive = storedHeart !== null
        //     ? JSON.parse(storedHeart)
        //     : Boolean(car.heart);

        // if (isHeartActive) {
        //     heartIcon.className = "hearth-icon-full top-right-icon";
        // } else {
        //     heartIcon.className = "hearth-icon-empty top-right-icon";
        // }

        // // Click handler
        // heartIcon.addEventListener("click", () => {
        //     const isActive = heartIcon.classList.toggle("hearth-icon-full");
        //     heartIcon.classList.toggle("hearth-icon-empty", !isActive);

        //     localStorage.setItem(storageKey, JSON.stringify(isActive));

        //     // patch_car(car.id, section, { heart: isActive });
        // });
        // Icono corazón
        const heartIcon = document.createElement("i");
        
        const storageKey = `heart_car_${car.id}`;

        // Estado inicial (localStorage → backend)
        const storedHeart = localStorage.getItem(storageKey);
        const isHeartActive = storedHeart !== null
            ? JSON.parse(storedHeart)
            : Boolean(car.heart);

        // Clases base
        heartIcon.classList.add("twitter-heart", "top-right-icon");

        // Pintar estado inicial
        if (isHeartActive) {
            heartIcon.classList.add("is-active");
        } else {
            heartIcon.classList.add("is-inactive");
        }

        // Click
        heartIcon.addEventListener("click", () => {
            const willActivate = !heartIcon.classList.contains("is-active");

            // Limpiar estado anterior
            heartIcon.classList.remove("is-active", "is-inactive");

            if (willActivate) {
                heartIcon.classList.add("is-active", "is-animating");
            } else {
                heartIcon.classList.add("is-inactive");
            }

            // Guardar estado
            localStorage.setItem(storageKey, JSON.stringify(willActivate));
            
            // patch_car(car.id, section, { heart: willActivate });

            // Quitar clase de animación al terminar
            if (willActivate) {
                setTimeout(() => {
                    heartIcon.classList.remove("is-animating");
                }, 800);
            }
        });



        // Título
        const title = document.createElement("h3");
        title.className = "card-title";
        title.textContent = car.name;

        // Subtítulo
        const subtitle = document.createElement("h4");
        subtitle.className = "card-subtitle";
        subtitle.textContent = car.type;

        // Contenedor imagen
        const imgContainer = document.createElement("div");
        imgContainer.className = "card-img-container";

        const img = document.createElement("img");
        img.src = car.img;
        img.alt = car.name;
        img.className = "w-100";

        imgContainer.appendChild(img);

        // Info (gas, steering, capacity)
        const infoContainer = document.createElement("div");
        infoContainer.className = "w-100 d-flex justify-content-around align-items-center";

        const gas = document.createElement("span");
        gas.className = "secondary-text";
        gas.innerHTML = `<i class="gas-station-icon"></i>${car.gas}`;

        const steering = document.createElement("span");
        steering.className = "secondary-text";
        steering.innerHTML = `<i class="manual-icon"></i>${car.steering}`;

        const capacity = document.createElement("span");
        capacity.className = "secondary-text";
        capacity.innerHTML = `<i class="profile-2-users-icon"></i>${car.capacity}`;

        infoContainer.append(gas, steering, capacity);

        // Precio
        const priceContainer = document.createElement("div");
        priceContainer.className = "card-price-container w-100 d-flex justify-content-around align-items-center mt-3";

        const price = document.createElement("span");
        price.className = "card-price";
        price.innerHTML = `${car.price} <span class="secondary-text">${car.day}</span>`;

        // Botón
        const button = document.createElement("button");
        button.className = "btn btn-primary btn-sm primary-background";
        button.textContent = "Rent Now";

        priceContainer.appendChild(price);

        // Descuento (si existe)

        if (car.discount !== null) {
            const discount = document.createElement("span");
            discount.className = "secondary-text discount-text";
            discount.textContent = car.discount;
            priceContainer.appendChild(discount);
        }

        priceContainer.appendChild(button);

        // Ensamblar card
        card.append(
            heartIcon,
            title,
            subtitle,
            imgContainer,
            infoContainer,
            priceContainer
        );

        col.appendChild(card);
        target.appendChild(col);
    });
}