import "./output.css";
import { homePage } from "./home.js";
import { aboutPage } from "./about.js";
import { menuPage } from "./menu.js";

const buttons = document.querySelectorAll("button");

function setActive(button) {
  buttons.forEach(b => b.classList.remove("bg-red-500"));
  button.classList.add("bg-red-500", "pb-14");
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => setActive(btn));
});

const homeButton = document.getElementById("home-button");
const aboutButton = document.getElementById("about-button");
const menuButton = document.getElementById("menu-button");
aboutButton.addEventListener("click", () => aboutPage());
homeButton.addEventListener("click", () => homePage());
menuButton.addEventListener("click", () => menuPage());

setActive(homeButton); 
homePage();

