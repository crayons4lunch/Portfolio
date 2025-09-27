// Basic script for contact mailto and simple scroll behavior
function submitForm(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const message = form.message.value;
  const subject = encodeURIComponent('Portfolio inquiry from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);
  window.location.href = 'mailto:hello@jaydenpage.design?subject=' + subject + '&body=' + body;
}
// smooth scrolling for internal links
document.addEventListener('click', function(e){
  const a = e.target.closest('a[href^="#"]');
  if(a){ e.preventDefault(); const id = a.getAttribute('href'); document.querySelector(id).scrollIntoView({behavior:"smooth"}); }
});
