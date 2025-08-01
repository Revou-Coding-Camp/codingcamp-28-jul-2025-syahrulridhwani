document.addEventListener("DOMContentLoaded", function () {
  // Sapaan
  const name = prompt("Hi! What's your name?");
  if (name) {
    document.getElementById("username").textContent = name.toUpperCase();
  }

  // Handle Form Submit
  const form = document.getElementById("messageForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const birthdate = document.getElementById("birthdate").value;
    const message = document.getElementById("messageBox").value;

    // Tampilkan hasil sebagai popup
    alert(
      `📩 Message Sent!\n\nEmail: ${email}\nTanggal Lahir: ${birthdate}\nPesan: ${message}`
    );

    // Opsional: reset form setelah submit
    form.reset();
  });
});
