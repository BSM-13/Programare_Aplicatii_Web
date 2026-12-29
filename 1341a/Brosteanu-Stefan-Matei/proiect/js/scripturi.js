var stilSalvat = localStorage.getItem("stil");

if (stilSalvat === "stil1.css" || stilSalvat === "stil2.css") {
  document.getElementById("stil").href = "./css/" + stilSalvat;
}

function schimbaStil() {
  var link = document.getElementById("stil");
  var stilNou;

  if (link.href.endsWith("stil1.css")) {
    stilNou = "stil2.css";
  } else {
    stilNou = "stil1.css";
  }

  link.href = "./css/" + stilNou;
  localStorage.setItem("stil", stilNou);
}

function schimbaFundal() {
  var main = document.getElementById("main");

  if (main.style.backgroundColor === "white") {
    main.style.backgroundColor = "";
  } else {
    main.style.backgroundColor = "white";
  }
}
