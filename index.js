let currentImageIndex = 0;
let images = [];
let modal = document.getElementById("modal");
let modalImg = document.getElementById("modal-img");

// Load images from localStorage
window.onload = function () {
    const savedImages = JSON.parse(localStorage.getItem("galleryImages")) || [
        "http://getwallpapers.com/wallpaper/full/4/1/8/891626-best-wallpaper-of-study-1920x1200.jpg",
        "https://wallpaperaccess.com/full/81235.jpg"
    ];
    localStorage.setItem("galleryImages", JSON.stringify(savedImages));
    renderGallery();
};

// Render gallery
function renderGallery() {
    const storedImages = JSON.parse(localStorage.getItem("galleryImages")) || [];
    const gallery = document.getElementById("gallery");
    gallery.innerHTML = "";

    storedImages.forEach((src, index) => {
        let wrapper = document.createElement("div");
        wrapper.classList.add("image-wrapper");

        let img = document.createElement("img");
        img.src = src;
        img.classList.add("gallery-img");
        img.onclick = () => openModal(index);

        let delBtn = document.createElement("button");
        delBtn.classList.add("delete-btn");
        delBtn.textContent = "Delete";
        delBtn.onclick = (event) => deleteImage(event, index);

        let dlBtn = document.createElement("button");
        dlBtn.classList.add("download-btn");
        dlBtn.textContent = "Download";
        dlBtn.onclick = (event) => downloadImage(event, src);

        wrapper.appendChild(img);
        wrapper.appendChild(delBtn);
        wrapper.appendChild(dlBtn);
        gallery.appendChild(wrapper);
    });

    images = document.querySelectorAll(".gallery-img");
}

// Upload image
function uploadImage() {
    const file = document.getElementById("uploadInput").files[0];
    if (!file) {
        alert("Please select an image to upload.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        const storedImages = JSON.parse(localStorage.getItem("galleryImages")) || [];
        storedImages.push(e.target.result);
        localStorage.setItem("galleryImages", JSON.stringify(storedImages));
        renderGallery();
    };
    reader.readAsDataURL(file);
}

// Delete image
function deleteImage(event, index) {
    event.stopPropagation();
    let storedImages = JSON.parse(localStorage.getItem("galleryImages")) || [];
    storedImages.splice(index, 1);
    localStorage.setItem("galleryImages", JSON.stringify(storedImages));
    renderGallery();
}

// Download image
function downloadImage(event, src) {
    event.stopPropagation();
    let a = document.createElement("a");
    a.href = src;
    a.download = "image.jpg";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Modal functions
function openModal(index) {
    currentImageIndex = index;
    modal.style.display = "flex";
    modalImg.src = images[index].src;
}

function closeModal() {
    modal.style.display = "none";
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    modalImg.src = images[currentImageIndex].src;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    modalImg.src = images[currentImageIndex].src;
}

// Close modal when clicking outside image
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeModal();
    }
});
