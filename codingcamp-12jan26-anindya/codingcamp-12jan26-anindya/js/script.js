document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const birth = document.getElementById("birth").value;
  const message = document.getElementById("messageText").value;
  const gender = document.querySelector('input[name="gender"]:checked');

  if (!name || !birth || !gender || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  const now = new Date();

  document.getElementById("result").innerHTML = `
    <p><strong>Current Time:</strong> ${now}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${birth}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender.value}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;
});
