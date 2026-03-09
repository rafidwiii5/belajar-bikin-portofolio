function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: `smooth`})
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("message").innerText =
    "Pesan Berhasil dikirim. Terima Kasih";
    this.reset();
});