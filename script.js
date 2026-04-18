document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let service = document.getElementById("service").value;
  let time = document.getElementById("time").value;

  let message = `Hello, I'd like to book.%0AName: ${name}%0AService: ${service}%0ATime: ${time}`;

  window.open(`https://wa.me/447846372939?text=${message}`, "_blank");
});