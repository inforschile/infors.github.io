// Confirmación en pantalla: no es un correo automático al visitante.
(() => {
  const form = document.querySelector('.contact-form');
  const message = document.getElementById('form-message');
  if (!form || !message) return;

  let enviando = false; // evita doble envío

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (enviando) return;
    enviando = true;

    const button = form.querySelector('button[type="submit"]');
    const textoOriginal = button.textContent;
    button.disabled = true;
    button.textContent = 'Enviando…';
    message.textContent = 'Enviando tu mensaje…';
    message.style.color = '#084978';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Fallo en el envío');
      form.reset();
      message.style.color = '#176e43';
      message.textContent = '✅ ¡Gracias por escribirnos! Recibimos tu mensaje y te responderemos pronto.';
    } catch (_) {
      message.style.color = '#b32727';
      message.textContent = 'No pudimos enviar tu mensaje. Intenta nuevamente o contáctanos por WhatsApp.';
    } finally {
      button.disabled = false;
      button.textContent = textoOriginal;
      enviando = false;
    }
  });
})();
