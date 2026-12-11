
    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector(".dropbtn");

        button.addEventListener("click", function(e) {
            e.preventDefault();

            dropdowns.forEach(item => {
                if (item !== dropdown) {
                    item.classList.remove("active");
                }
            });

            dropdown.classList.toggle("active");
        });
    });

    document.addEventListener("click", function(e) {
        if (!e.target.closest(".dropdown")) {
            dropdowns.forEach(item => {
                item.classList.remove("active");
            });
        }
    });
