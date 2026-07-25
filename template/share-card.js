// Generic canvas share-card renderer. Each game calls renderShareCard() with
// its own title/result text, then wireShareButton() to hook up download.

function renderShareCard(canvas, options) {
  options = options || {};
  var title = options.title || "The Pile";
  var resultText = options.resultText || "";
  var accent = options.accent || "#ffcc4d";

  canvas.width = 1200;
  canvas.height = 630;
  var ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0b0b0d";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, canvas.width, 12);

  ctx.fillStyle = "#e8e8ea";
  ctx.font = "bold 64px system-ui, sans-serif";
  wrapText(ctx, title, 80, 200, canvas.width - 160, 72);

  ctx.fillStyle = accent;
  ctx.font = "600 40px system-ui, sans-serif";
  wrapText(ctx, resultText, 80, 380, canvas.width - 160, 52);

  ctx.fillStyle = "#9a9aa2";
  ctx.font = "28px system-ui, sans-serif";
  ctx.fillText("thepile.example", 80, canvas.height - 60);

  return canvas;
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  var words = String(text).split(" ");
  var line = "";
  for (var i = 0; i < words.length; i++) {
    var testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && line !== "") {
      ctx.fillText(line, x, y);
      line = words[i] + " ";
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, y);
}

function wireShareButton(button, canvas, filename) {
  button.addEventListener("click", function () {
    canvas.toBlob(function (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = filename || "the-pile-share-card.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }, "image/png");
  });
}
