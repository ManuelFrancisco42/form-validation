import app from "./app"
import "../css/style.css"
import favicon from "../assets/images/favicon.ico"

const img = document.getElementById("webImg");
img.src= "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80";
img.alt = "web image";

const fav = document.getElementById("favicon");
if (fav) {
  fav.href = favicon;
}

