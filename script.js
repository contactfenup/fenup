// Multi-step form logic + simple Netlify success alert
document.querySelectorAll('[data-next]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const step = btn.closest('.step');
    const next = step.nextElementSibling;
    if(next){ step.classList.remove('active'); next.classList.add('active'); }
  });
});
document.querySelectorAll('[data-prev]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const step = btn.closest('.step');
    const prev = step.previousElementSibling;
    if(prev){ step.classList.remove('active'); prev.classList.add('active'); }
  });
});

document.addEventListener('submit', function(e){
  const form = e.target;
  if(form.matches('form[name="devis-fenup"], form[name="inscription-pro"]')){
    setTimeout(()=>{
      alert('Merci ! Votre formulaire a été envoyé.');
      form.reset();
      const first = form.querySelector('.step');
      if(first){
        form.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
        first.classList.add('active');
      }
    }, 300);
  }
});