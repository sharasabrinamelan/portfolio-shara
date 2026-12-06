
// Menampilkan tahun secara otomatis pada footer
const footer = document.querySelector(".footer p");

if (footer) {
    footer.innerHTML = `&copy; ${new Date().getFullYear()} Shara Sabrina Melan. All Rights Reserved.`;
}

// Menutup navbar setelah menu diklik
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const navbarMenu = document.querySelector("#menuNavbar");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (navbarMenu.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        }
    }); 
});
