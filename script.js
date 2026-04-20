const keyboardBtn = document.querySelector("#info-upper");
const buttonCode = document.querySelector("#info-lower");
const asciiCode = document.querySelector("#info-ascii");

// Eğer elemanlar bulunamazsa konsolda hata ver, boşuna event ekleme
if (!keyboardBtn || !buttonCode || !asciiCode) {
  console.error("HATA: HTML elemanları bulunamadı! ID'leri kontrol et.");
} else {
  initEvents();
}

function initEvents() {
  /**
   * Keydown Event
   */
  window.addEventListener("keydown", (e) => {
    // Space tuşu metin içinde boşluk olarak göründüğü için özel kontrol
    const keyName = e.key === " " ? "Space" : e.key;

    keyboardBtn.textContent = `You pressed: ${keyName}`;
    buttonCode.textContent = e.code; // Fiziksel tuş konumu (örn: KeyA)
    asciiCode.textContent = `ASCII Code: ${e.key.charCodeAt(0)}`;

    buttonCode.style.color = "#2ecc71";
    buttonCode.style.transform = "scale(1.1)";
    asciiCode.style.color = "#e74c3c";
    asciiCode.style.transform = "scale(1.1)";
  });

  /**
   * Keyup Event
   */
  window.addEventListener("keyup", (e) => {
    const keyName = e.key === " " ? "Space" : e.key;
    keyboardBtn.textContent = `You released: ${keyName}`;

    buttonCode.style.color = "maroon";
    buttonCode.style.transform = "scale(1)";
    asciiCode.style.color = "maroon";
    asciiCode.style.transform = "scale(1)";
  });
}
