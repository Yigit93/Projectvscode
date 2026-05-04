const menuLinks = document.querySelectorAll(".profil-nav a");
const panels = document.querySelectorAll(".profil-panel");

menuLinks.forEach(link =>{
    link.addEventListener("click",function(e){
        e.preventDefault();

        menuLinks.forEach(l => l.classList.remove("aktif"));
        this.classList.add("aktif");

        panels.forEach(p => p.classList.remove("aktif"));

        const target = this.getAttribute("data-target");
        document.getElementById(target).classList.add("aktif");
    });
});


const filtreler = document.querySelectorAll(".filtre");
const urunler = document.querySelectorAll(".item-karti");

const filtreBtn = document.getElementById("filtreBtn");

filtreBtn.addEventListener("click", filtrele);

function filtrele() {

    let secili = [];

    const minFiyat = parseFloat(document.getElementById("minfiyat").value) || 0;
    const maxFiyat = parseFloat(document.getElementById("maxfiyat").value) || Infinity;

    filtreler.forEach(f => {
        if (f.checked) {
            secili.push(f.value);
        }
    });

    urunler.forEach(urun => {

        const kategori = urun.getAttribute("data-category");
        const fiyat = parseFloat(urun.getAttribute("data-price"));

        const kategoriUygun = (secili.length === 0 || secili.includes(kategori));
        const fiyatUygun = (fiyat >= minFiyat && fiyat <= maxFiyat);

        if (kategoriUygun && fiyatUygun) {
            urun.classList.remove("d-none");
        } else {
            urun.classList.add("d-none");
        }

    });
}
const urlParams = new URLSearchParams(window.location.search);
const kategori = urlParams.get("data-category");

if (kategori) {

    const filtreler = document.querySelectorAll(".filtre");

    filtreler.forEach(f => {
        if (f.value === kategori) {
            f.checked = true;
        }
    });


    filtrele();
}