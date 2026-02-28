let count = 0;

const number = document.getElementById("number");
const error = document.getElementById("error");
const clearBtn = document.getElementById("clearBtn");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");

incrementBtn.addEventListener("click", function () {
    count++;
    number.innerHTML = count;
    error.style.display = "none";

    if (count > 0) {
        clearBtn.style.display = "inline-block";
    }
});

decrementBtn.addEventListener("click", function () {
    if (count === 0) {
        error.style.display = "block";
        return;
    }

    count--;
    number.innerHTML = count;
    error.style.display = "none";

    if (count === 0) {
        clearBtn.style.display = "none";
    }
});

clearBtn.addEventListener("click", function () {
    count = 0;
    number.innerHTML = count;
    clearBtn.style.display = "none";
    error.style.display = "none";
});