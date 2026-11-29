const kaart = L.map("kaart").setView([51.2194, 4.4025], 17);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap'
}).addTo(kaart);

L.marker([51.2194, 4.4025]).addTo(kaart)
    .bindPopup("Antwerpen")
    .openPopup();