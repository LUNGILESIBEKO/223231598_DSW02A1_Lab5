window.onload = function () {
  document.getElementById("blend-btn").onclick = blendSurname;
};

function blendSurname() {
  const surname = document.getElementById("surname").value.trim();
  const output = document.getElementById("output");

  output.innerHTML = "";

  if (surname === "") return;

  const font = document.getElementById("font").value;
  const fontSize = document.getElementById("font-size").value;
  const color = document.getElementById("color-select").value;

  let letters = surname.split("");

  const seq = document.getElementById("sequential").checked;
  const rev = document.getElementById("reverse").checked;
  const rand = document.getElementById("random").checked;

  if (rev) {
    letters = letters.reverse();
  }

  for (let i = 0; i < letters.length; i++) {
    const span = document.createElement("span");
    span.className = "letter";
    span.innerText = letters[i];

    span.style.fontFamily = font;
    span.style.fontSize = fontSize + "px";
    span.style.color = color;

    let x, y;

    if (seq || rev) {
      x = (i + 1) * 15;
      y = (i + 1) * 15;
    } else {
      x = Math.random() * 300;
      y = Math.random() * 100;
    }

    span.style.left = x + "px";
    span.style.top = y + "px";

    output.appendChild(span);
  }
}