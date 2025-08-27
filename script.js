const container = document.querySelector(".container");
const image = document.querySelector(".mt-img");

const cursor = {
    isDragging: false,
    initialPosition: 0,
};

let currentImage = 1;

updateImage = (direction) => {
    if (direction < 0) {
        if (currentImage == 16) {
            currentImage = 1;
        } else {
            currentImage += 1;
        }
    }

    if (direction > 0) {
        if (currentImage == 1) {
            currentImage = 16;
        } else {
            currentImage -= 1;
        }
    }

    image.src = `images/${currentImage}.png`;
};

container.addEventListener("mousedown", (event) => {
    cursor.isDragging = true;
    cursor.initialPosition = event.clientX;
});

container.addEventListener("mouseup", () => {
    cursor.isDragging = false;
});

container.addEventListener("mousemove", ({ clientX }) => {
    if (!cursor.isDragging) return;

    const offset = cursor.initialPosition - clientX;

    if (Math.abs(offset) >= 50) {
        updateImage(offset)
        cursor.initialPosition = clientX;
    }
});