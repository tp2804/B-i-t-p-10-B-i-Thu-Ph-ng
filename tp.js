const convatList = [
    {
        ten:"Mèo",
        khuvuc:"Trong nhà",
        folder:"images/meo/",
        imacount:10,
        preflx:"meo",
        nguon:"images/meo/meo_1.jpg",
    },
    {
        ten:"Thỏ",
        khuvuc:"Rừng rậm",
        folder:"images/tho/",
        imacount:10,
        preflx:"tho",
        nguon:"images/tho/tho_1.jpg",
    },
    {
        ten:"Nhím",
        khuvuc:"Rừng rậm",
        folder:"images/nhim/",
        imacount:10,
        preflx:"nhim",
        nguon:"images/nhim/nhim_1.jpg",
    },
    {
        ten:"Bươm bướm",
        khuvuc:"Chỗ có hoa",
        folder:"images/buom_buom/",
        imacount:10,
        preflx:"buom_buom",
        nguon:"images/buom_buom/buom_buom_1.jpg",
    },
    {
        ten:"Rắn",
        khuvuc:"Rừng rậm",
        folder:"images/ran/",
        imacount:10,
        preflx:"ran",
        nguon:"images/ran/ran_1.jpg",
    }
];

const dsconvat = document.getElementById("location");
const gallery = document.getElementById("gallery");

convatList.forEach(convat => {
    const theconvat = document.createElement("div");
    theconvat.classList.add("location-card");

    theconvat.innerHTML = `
        <img src="${convat.nguon}" alt="${convat.ten}">
        <div class="location-name">Con vật: ${convat.ten}</div>
        <div class="location-note">Môi trường: ${convat.khuvuc}</div>
    `;

    theconvat.addEventListener("click", () => {
        loadGallery(convat);
    });

    dsconvat.appendChild(theconvat);
});

function loadGallery(convat) {
    gallery.innerHTML = "";
    for (let i = 1; i <= convat.imacount; i++) {
        const img = document.createElement("img");
        img.src = `${convat.folder}${convat.preflx}_${i}.jpg`;
        img.alt = `${convat.ten} ${i}`;
        gallery.appendChild(img);
    }
}