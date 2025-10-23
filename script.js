
/* Minimal JS: smooth scroll & fake form submission for static site */
document.addEventListener('click', function(e){
  if(e.target.matches('.main-nav a')){
    e.preventDefault();
    const id = e.target.getAttribute('href');
    document.querySelector(id).scrollIntoView({behavior:'smooth'});
  }
});

function fakeSubmit(e){
  e.preventDefault();
  // use mailto by building a link as fallback
  const form = document.getElementById('contactForm');
  const name = encodeURIComponent(form.name.value || '');
  const email = encodeURIComponent(form.email.value || '');
  const phone = encodeURIComponent(form.phone.value || '');
  const message = encodeURIComponent(form.message.value || '');
  const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0AMessage:%0D%0A${message}`;
  const mailto = `mailto:spytechgambia@gmail.com?subject=Website%20Contact%20from%20${name}&body=${body}`;
  window.location.href = mailto;
  return false;
}
