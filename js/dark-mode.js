
const html = document.documentElement;
const knop = document.getElementById("modus-knop");

function zetModus(donker) {
    html.classList.toggle("dark", donker);

    if (knop) {
        knop.innerHTML = donker
            ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-6 w-6">
                <circle cx="12" cy="12" r="4" stroke-width="2"/>
                <path stroke-width="2" stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
               </svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-6 w-6">
                <path stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z"/>
               </svg>`;
    }
}

const bewaard = localStorage.getItem("modus");
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;

zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
    knop.addEventListener("click", () => {
        const donker = !html.classList.contains("dark");

        zetModus(donker);
        localStorage.setItem("modus", donker ? "donker" : "licht");
    });
}
