// Configure o endereço oficial de WhatsApp da campanha.
const whatsappUrl = '';

if (whatsappUrl) {
  for (const link of document.querySelectorAll('[data-whatsapp]')) {
    link.href = whatsappUrl;
    link.hidden = false;
  }

  document.querySelector('#aviso-whatsapp').hidden = true;
}
