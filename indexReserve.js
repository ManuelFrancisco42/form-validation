import app from "./app"
import "../css/style.css"
import girl from "../assets/images/girl.jpg"
import favicon from "../assets/images/favicon.ico"

const img = document.getElementById("girl");
img.src = girl;
img.alt = "Girl";
document.body.appendChild(img);

const fav = document.getElementById("favicon");
if (fav) {
  fav.href = favicon;
}