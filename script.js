// =========================================================================
// 👇 PASTE YOUR GOOGLE DRIVE LINK BELOW 👇
// =========================================================================
const GOOGLE_DRIVE_LINK = "https://drive.google.com/drive/folders/1fiU10KFz2w9ZzsWiYByPrG9g9JoT6gL0";

const bookScene = document.getElementById("bookScene");
const bookWrapper = document.getElementById("bookWrapper");
const openDriveBtn = document.getElementById("openDriveBtn");

function openDriveLink() {
  window.open(GOOGLE_DRIVE_LINK, "_blank", "noopener,noreferrer");
}

// 3D Mouse Tilt Effect
bookScene.addEventListener("mousemove", (e) => {
  const rect = bookScene.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((x - centerX) / centerX) * 18 - 8;
  const rotateX = -((y - centerY) / centerY) * 14 + 3;

  bookWrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.03)`;
});

// Reset Book Position on Mouse Leave
bookScene.addEventListener("mouseleave", () => {
  bookWrapper.style.transform = "rotateX(4deg) rotateY(-12deg) translateY(0) scale(1)";
});

// Open Google Drive Link on Book or Button Click
bookScene.addEventListener("click", openDriveLink);
openDriveBtn.addEventListener("click", openDriveLink);
