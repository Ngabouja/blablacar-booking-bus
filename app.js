const addTrips = document.querySelector("#add-trips");
const dialog = document.querySelector("dialog");
const formTrips = document.querySelector("#trips-form");
const tripsList = document.querySelector("#trips-list");
const searchForm = document.querySelector("#search-form");
const dateDepar = document.querySelector("#date");
const moreTrips = document.querySelector("#more-trips");

addTrips.addEventListener("click", () => {
	dialog.showModal();
});

formTrips.addEventListener("submit", async (e) => {
	e.preventDefault();
	const formData = new FormData(formTrips);

	for (element of formData) {
		console.log(element[0], element[1]);
	}

	const repo = await fetch("http://10.69.4.8:3000/v1/trips?departure", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: "Bearer 123",
		},
		body: JSON.stringify(formData),
	});
	const data = await repo.json();

	console.log(data);
	dialog.close();
});

function create(photo, depar, arrive, heure, min, prix) {
	const div = document.createElement("div");
	div.classList.add("trips-card");

	const img = document.createElement("img");
	img.classList.add("trips-card-img");
	img.alt = arrive;
	img.src = photo;

	const div1 = document.createElement("div");
	div1.classList.add("trips-card-content");

	const div2 = document.createElement("div");
	div2.classList.add("trips-card-route");

	const div3 = document.createElement("div");
	div3.classList.add("trips-card-routing");

	const svg1 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg1.setAttribute("width", "17");
	svg1.setAttribute("height", "60");
	svg1.setAttribute("viewBox", "0 0 17 60");
	svg1.innerHTML = `
    <path d="M16.3635 8.18182C16.3635 11.7545 14.0999 14.7818 10.909 15.9L10.909 44.1C14.0999 45.2182 16.3635 48.2455 16.3635 51.8182C16.3635 53.9881 15.5015 56.0692 13.9671 57.6036C12.4327 59.138 10.3517 60 8.18171 60C6.01175 60 3.93068 59.138 2.39629 57.6036C0.861898 56.0692 -0.000110626 53.9881 -0.000110626 51.8182C-0.000110626 48.2455 2.26353 45.2182 5.45443 44.1L5.45443 15.9C2.26353 14.7818 -0.000110626 11.7545 -0.000110626 8.18182C-0.000110626 6.01186 0.861898 3.93079 2.39629 2.3964C3.93068 0.862011 6.01175 0 8.18171 0C10.3517 0 12.4327 0.862011 13.9671 2.3964C15.5015 3.93079 16.3635 6.01186 16.3635 8.18182Z" fill="#001536" />`;

	const div4 = document.createElement("div");
	div4.classList.add("trips-card-cities");

	const p1 = document.createElement("p");

	p1.textContent = depar;

	const p2 = document.createElement("p");

	p2.textContent = arrive;

	const div5 = document.createElement("div");
	div5.classList.add("trips-card-duration");

	const p3 = document.createElement("p");

	p3.textContent = "Durée";

	const p4 = document.createElement("p");

	p4.textContent = heure + "h " + min;

	const hr = document.createElement("hr");

	const div6 = document.createElement("div");
	div6.classList.add("trips-card-append");

	const div7 = document.createElement("div");
	div7.classList.add("trips-card-price");

	const h6 = document.createElement("h6");

	h6.textContent = "Dès";

	const span = document.createElement("span");
	const h3 = document.createElement("h3");

	h3.textContent = prix;

	const euros = document.createElement("h3");

	euros.textContent = "€";

	const btn = document.createElement("button");

	btn.classList.add("btn", "trips-btn");

	const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg2.setAttribute("width", "17");
	svg2.setAttribute("height", "16");
	svg2.setAttribute("viewBox", "0 0 16 16");
	svg2.innerHTML = `
    <path d="M0 6.92V8.92H12L6.5 14.42L7.92 15.84L15.84 7.92L7.92 0L6.5 1.42L12 6.92H0Z" fill="white" />`;

	div.appendChild(img);
	div.appendChild(div1);
	div1.appendChild(div2);
	div2.appendChild(div3);
	div3.appendChild(svg1);
	div3.appendChild(div4);
	div4.appendChild(p1);
	div4.appendChild(p2);
	div2.appendChild(div5);
	div5.appendChild(p3);
	div5.appendChild(p4);
	div1.appendChild(hr);
	div1.appendChild(div6);
	div6.appendChild(div7);
	div7.appendChild(h6);
	div7.appendChild(span);
	span.appendChild(h3);
	span.appendChild(euros);
	div6.appendChild(btn);
	btn.appendChild(svg2);

	return div;
}

const dateDepartu = dateDepar.value;

searchForm.addEventListener("submit", async (e) => {
	e.preventDefault();

	const reponse = await fetch(
		"http://10.69.4.8:3000/v1/trips?departure=" + dateDepartu,
		{
			method: "GET",
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);

	const data = await reponse.json();

	tripsList.innerHTML = "";
	moreTrips.style.display = "block";

	console.log(data);

	for (let i = 0; i < data.length; i++) {
		const trouver = data[i];
		const card = create(
			trouver.cover,
			trouver.departure,
			trouver.arrival,
			trouver.durationHours,
			trouver.durationMinutes,
			trouver.price,
		);

		tripsList.appendChild(card);
	}
});

moreTrips.addEventListener("click", async () => {
	let num = 0;
	const re = await fetch(
		"http://10.69.4.8:3000/v1/trips?departure=" + dateDepartu + "&page" + num,
		{
			method: "GET",
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);

	const data = await re.json();
	for (let i = 0; i < data.length; i++) {
		const trouver = data[i];

		const card = create(
			trouver.cover,
			trouver.departure,
			trouver.arrival,
			trouver.durationHours,
			trouver.durationMinutes,
			trouver.price,
		);

		tripsList.appendChild(card);
	}

	num++;
});
