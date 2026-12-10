const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");
const darkBtn = document.getElementById("darkBtn");

welcomeBtn.addEventListener("click", function () {
    welcomeMsg.textContent = "مرحبًا بك في تقريري عن الذكاء الاصطناعي والمطورين المبتدئين، أتمنى لك قراءة ممتعة.";
});

darkBtn.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
        darkBtn.textContent = "الوضع النهاري";
    } else {
        darkBtn.textContent = "الوضع الليلي";
    }
});