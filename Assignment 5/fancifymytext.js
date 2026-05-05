function makeBigger() {
  document.getElementById("textArea").style.fontSize = "24pt";
}

function changeStyle() {
  var textArea = document.getElementById("textArea");
  var fancy = document.getElementById("fancy");

  if (fancy.checked) {
    textArea.style.fontWeight = "bold";
    textArea.style.color = "blue";
    textArea.style.textDecoration = "underline";
  } else {
    textArea.style.fontWeight = "normal";
    textArea.style.color = "black";
    textArea.style.textDecoration = "none";
  }
}

function mooText() {
  var textArea = document.getElementById("textArea");

  var text = textArea.value.toUpperCase();

  var sentences = text.split(".");
  for (var i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i].trim() + "-Moo";
  }

  textArea.value = sentences.join(".");
}
