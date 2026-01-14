const message = `I never thought we could make it this far. Starting from the day I ignored you for three days.\nFrom the small and unexpected things. The things that made you happy and even annoyed with me.\n\nI'm grateful that you're willing to endure in all situations and conditions.\n\nThank you for loving me.\n\nAnd I'm sorry for all the things that disappointed you.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}