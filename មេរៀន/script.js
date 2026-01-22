const btnHello = document.getElementById("btnHello");
const btnChange = document.getElementById("btnChange");
const bio = document.getElementById("bio");

btnHello.addEventListener("click", () => {
  alert("សួស្តី! 😊 ខ្ញុំរីករាយដែលអ្នកកំពុងរៀនកូដ!");
});

btnChange.addEventListener("click", () => {
  bio.innerHTML = "ឥឡូវនេះ Profile Website របស់ខ្ញុំមាន JavaScript អន្តរកម្ម 🎉";
});
const form = document.getElementById("contactForm");
const error = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    error.innerText = "សូមបំពេញព័ត៌មានទាំងអស់ ❌";
    return;
  }

  error.style.color = "green";
  error.innerText = "ផ្ញើសារបានជោគជ័យ ✅";

  form.reset();
});
