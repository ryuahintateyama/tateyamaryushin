function changeImage() {
    document.getElementById("photo").src = "image/IMG_4755.jpeg";

    setTimeout(function() {
        document.getElementById("photo").src = "image/IMG_4754.jpeg";
    }, 3000);
}
