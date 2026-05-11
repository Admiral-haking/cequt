window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 500); // Wait for fade-out transition
    }, 3000); // 3-second delay
});