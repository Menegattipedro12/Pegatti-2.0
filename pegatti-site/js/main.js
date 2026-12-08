// Busca de cidades, lista de destino e envio do orçamento pelo WhatsApp.
var ul=document.getElementById('lista'),sel=document.getElementById('para'),mq=document.getElementById('marq');
cidades.forEach(function(c){
  var li=document.createElement('li');li.textContent=c+', PR';li.dataset.n=c.toLowerCase();ul.appendChild(li);
  var o=document.createElement('option');o.value=c;o.textContent=c;sel.appendChild(o);
});
mq.innerHTML=cidades.concat(cidades).map(function(c){return '<span>'+c.replace(/&/g,'&amp;')+'</span>'}).join('');
document.getElementById('busca').addEventListener('input',function(){
  var q=this.value.toLowerCase().trim(),n=0;
  ul.querySelectorAll('li').forEach(function(li){var ok=li.dataset.n.indexOf(q)>-1;li.hidden=!ok;if(ok)n++;});
  document.getElementById('none').style.display=n?'none':'block';
});
document.getElementById('form').addEventListener('submit',function(e){
  e.preventDefault();
  var m='Olá! Gostaria de um orçamento de frete. Saída: '+document.getElementById('de').value.trim()+
    '. Destino: '+sel.value+'. Carga: '+document.getElementById('carga').value.trim()+'.';
  window.open('https://wa.me/5546988316376?text='+encodeURIComponent(m),'_blank','noopener');
});
