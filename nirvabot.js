document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.getElementById('nirvabot-toggle');
  const container = document.getElementById('nirvabot-container');
  const closeBtn = document.getElementById('nirvabot-close');
  const sendBtn = document.getElementById('nirvabot-send');
  const input = document.getElementById('nirvabot-input');
  const messages = document.getElementById('nirvabot-messages');

  // add quick action buttons (predefined options)
  const quickContainer = document.createElement('div');
  quickContainer.className = 'nirva-quick';
  const quickOptions = [
    {label: 'Menú', value: 'menú'},
    {label: 'Hacer pedido', value: 'pedido'},
    {label: 'Horario', value: 'horario'},
    {label: 'Ubicación', value: 'ubicación'},
    {label: 'Gracias', value: 'gracias'}
  ];
  quickOptions.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = opt.label;
    btn.addEventListener('click', function(){
      // simulate user message and bot reply
      addMessage(opt.label, false);
      setTimeout(()=>{
        addMessage(botReply(opt.value), true);
      }, 250);
    });
    quickContainer.appendChild(btn);
  });
  // insert quick actions above messages
  if(messages && messages.parentNode){
    messages.parentNode.insertBefore(quickContainer, messages);
    // add a small note indicating quick options are available (typing allowed)
    const note = document.createElement('div');
    note.className = 'nirva-note';
    note.textContent = 'Puedes escribir o usar las opciones rápidas.';
    messages.parentNode.insertBefore(note, messages);
  }

  if(!toggle || !container) return;

  function openBot(){
    container.classList.add('open');
    container.setAttribute('aria-hidden','false');
    input && input.focus();
  }
  function closeBot(){
    container.classList.remove('open');
    container.setAttribute('aria-hidden','true');
  }

  toggle.addEventListener('click', function(){
    if(container.classList.contains('open')) closeBot(); else openBot();
  });

  closeBtn && closeBtn.addEventListener('click', closeBot);

  function addMessage(text, fromBot){
    const d = document.createElement('div');
    d.className = 'nirva-msg ' + (fromBot ? 'nirva-bot' : 'nirva-user');
    d.textContent = text;
    messages.appendChild(d);
    messages.scrollTop = messages.scrollHeight;
  }

  function botReply(userText){
    // Simple canned replies; supports accented and non-accented keywords
    const t = (userText || '').toLowerCase();
    if(/m(en|é)u|pizzas|bebidas|paquetes/.test(t)){
      return 'Aquí tienes algunas opciones del menú:\n- Pizza Hawaiana $12.99\n- Pizza Pepperoni $13.99\n- Pizza Vegetariana $11.99\nVisita la página "Pizzas" para ver más.';
    }
    if(/pedid|comprar|agregar/.test(t)) return 'Si quieres agregar un producto, usa el botón "Agregar" en la tarjeta del producto.';
    if(/horari|hora/.test(t)) return 'Abrimos todos los días de 10:00 a 23:00.';
    if(/ubicaci[oó]n|direcci[oó]n|donde/.test(t)) return 'Nos encuentras en Av. López Mateos 123, CDMX.';
    if(/gracias|ok|vale/.test(t)) return '¡De nada! ¿Algo más en lo que te pueda ayudar?';
    return 'Lo siento, no entendí. Usa las opciones rápidas o escribe "menú".';
  }

  // Re-enable manual sending: attach handlers for button and Enter
  function sendMessage(){
    if(!input) return;
    const v = input.value.trim();
    if(!v) return;
    addMessage(v, false);
    input.value = '';
    setTimeout(()=>{
      addMessage(botReply(v), true);
    }, 600);
  }

  if(sendBtn){
    sendBtn.addEventListener('click', sendMessage);
  }
  if(input){
    input.removeAttribute('disabled');
    input.removeAttribute('aria-disabled');
    input.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); sendMessage(); } });
  }

  // ensure container starts hidden
  container.setAttribute('aria-hidden','true');
});
