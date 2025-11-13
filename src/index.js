import "./output.css";
import { homePage } from "./home.js";

const buttons = document.querySelectorAll("button");

function setActive(button) {
  buttons.forEach(b => b.classList.remove("bg-red-500"));
  button.classList.add("bg-red-500", "pb-14");
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => setActive(btn));
});

const homeButton = document.getElementById("home-button");

setActive(homeButton); 
homePage();