const kaart = L.map("kaart").setView([51.2194, 4.4025], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap'
}).addTo(kaart);


const logo = L.divIcon({
    className: "",
    html: '<img src="./images/Logo/image7.jpg" alt="logo locaion marker" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;">',
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.2194, 4.4025], { icon: logo })
    .addTo(kaart)
    .bindPopup("Antwerpen")
    .openPopup();