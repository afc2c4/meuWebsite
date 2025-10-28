//
// script.js
//
// JavaScript for the Smart Notes portfolio website.
// This file handles form submission for the participation
// form, ensuring a friendly user experience by showing
// a success message and resetting the fields.

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('participation-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      // Collect form values (not sent to a server in this demo)
      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      // Basic validation: ensure no empty strings
      if (nome === '' || email === '' || telefone === '') {
        alert('Por favor, preencha todos os campos antes de enviar.');
        return;
      }
      // Show confirmation to the user
      alert('Obrigado por participar, ' + nome + '! Em breve entraremos em contato.');
      // Reset the form to clear values
      form.reset();
    });
  }
});