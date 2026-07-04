const formulario = document.querySelector(".formulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = formulario.querySelector('input[type="text"]').value;
  const telefone = formulario.querySelector('input[type="tel"]').value;
  const mensagem = formulario.querySelector("textarea").value;

  if (nome === "" || telefone === "") {
    alert("Por favor, preencha nome e telefone.");
    return;
  }

  alert(
    `Obrigado, ${nome}! Recebemos sua mensagem e entraremos em contato pelo telefone ${telefone}.`
  );

  formulario.reset();
});

const linksMenu = document.querySelectorAll(".menu a");

linksMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    console.log("Usuário clicou em:", link.textContent);
  });
});