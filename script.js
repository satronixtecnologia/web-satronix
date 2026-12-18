document.addEventListener('DOMContentLoaded',function(){
  var toggle=document.getElementById('menuToggle');
  var nav=document.getElementById('mainNav');
  if(toggle&&nav){toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',open?'true':'false');
  });}
  var form=document.getElementById('budgetForm');
  if(form){form.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(form);
    var nombre=(d.get('nombre')||'').toString().trim();
    var telefono=(d.get('telefono')||'').toString().trim();
    var dispositivo=(d.get('dispositivo')||'').toString().trim();
    var modelo=(d.get('modelo')||'').toString().trim();
    var averia=(d.get('averia')||'').toString().trim();
    var descripcion=(d.get('descripcion')||'').toString().trim();
    var error=document.getElementById('formError');
    if(!nombre||!telefono||!dispositivo||!modelo||!averia){if(error)error.hidden=false;return;}
    if(error)error.hidden=true;
    var lines=['Hola Satronix, quiero pedir presupuesto de reparación.','',
      'Nombre: '+nombre,'Teléfono: '+telefono,'Dispositivo: '+dispositivo,
      'Marca y modelo: '+modelo,'Tipo de avería: '+averia];
    if(descripcion)lines.push('Descripción: '+descripcion);
    window.open('https://wa.me/34886127051?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
  });}
});
