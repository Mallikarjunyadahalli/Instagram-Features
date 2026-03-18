let text = document.querySelector(".text h2");
let btn = document.querySelector("button");
let image = document.querySelector(".image-section img");
let imageSection = document.querySelector(".image-section");
let like = document.querySelector(".image-section i");

let body = document.querySelector("body");
let cursor = document.querySelector(".cursor")

let change = false;

btn.addEventListener("click", () => {
  if (change === false) {
    text.textContent = "Friend Added";
    text.style.color = "#008CBA";
    btn.textContent = "Un Follow";
    btn.style.backgroundColor = "#f44336";
    change = true;

  } else {
    text.textContent = "Stranger";
    text.style.color = "#f44336";
    btn.textContent = "Follow";
    btn.style.backgroundColor = "#04aa6d";
    change = false;
  }
});

image.addEventListener("dblclick", () => {
    like.style.transform = "translate(-50%, -50%) scale(1)"
    like.style.color = "red"
    // like.style.color = "linear-gradient(115deg, #f9ce34, #ee2a7b, #6228d7)";
    setTimeout(() => {
        like.style.transform = "translate(-50%, -50%) scale(0)"
    }, 1500);
})


body.addEventListener("mousemove", (event) => {
    cursor.style.display = "block"
    cursor.style.left = event.x + "px"
    cursor.style.top = event.y + "px"
})

