/* Formularios de servicios: preparan una solicitud para enviarla por WhatsApp. */
(() => {
 const $=id=>document.getElementById(id), cfg=window.MAGIC_NOTES_CONFIG||{}, money=n=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n);
 const rates=window.STORE_RATES||{}, rate=key=>rates&&rates[key]!=null?Number(rates[key]):null;
 async function send(message,service,details={},files=[],total=null){
  const destination=service==='flowers'?(cfg.flowersWhatsappNumber||cfg.whatsappNumber):cfg.whatsappNumber;
  const number=String(destination||'').replace(/\D/g,'');
  if(!number){alert('Agrega el número de WhatsApp en js/config.js.');return false;}
  const fileNote=files.length?`\n\nRecuerda adjuntar manualmente en WhatsApp: ${files.map(file=>file.name).join(', ')}.`:'';
  const url=`https://wa.me/${number}?text=${encodeURIComponent(message+fileNote)}`;
  window.open(url,'_blank','noopener');
  return true;
 }
 function priceText(amount){return amount==null||!Number.isFinite(amount)?'Precio pendiente de confirmar':money(amount);}
 function downloads(container,files){
  container.innerHTML='';container.hidden=!files.length;if(!files.length)return;
  const title=document.createElement('p');title.textContent='Puedes descargar aquí una copia local de los archivos seleccionados:';container.append(title);
  files.forEach(file=>{const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;a.textContent=`Descargar ${file.name}`;a.className='button button-outline';container.append(a);});
 }
 function filesFor(input,list,downloadsBox,multiple=false){
  let selected=[];const paint=()=>{list.replaceChildren();selected.forEach((f,i)=>{const li=document.createElement('li'),b=document.createElement('button');li.append(document.createTextNode(f.name+' '));b.type='button';b.dataset.removeFile=String(i);b.textContent='Quitar';li.append(b);list.append(li);});};
  input.addEventListener('change',()=>{selected=multiple?[...selected,...input.files]:[...input.files].slice(0,1);input.value='';paint();});
  list.addEventListener('click',e=>{const b=e.target.closest('[data-remove-file]');if(b){selected.splice(Number(b.dataset.removeFile),1);paint();}});
  return ()=>selected;
 }
 const printInput=$('print-files');
 if(printInput){
  const selected=filesFor(printInput,$('print-file-list'),$('print-downloads'),true);
  const update=()=>{const pages=Number($('print-pages').value),copies=Number($('print-copies').value),r=rate('print'),total=r!=null&&pages>0&&copies>0?r*pages*copies:null;$('print-summary').textContent=`${$('print-color').value} · ${$('print-sides').value} · Cuadernillo: ${$('print-booklet').value} · ${pages} página(s) × ${copies} copia(s) · ${selected().length} archivo(s)`;};
  ['print-color','print-sides','print-booklet','print-pages','print-copies'].forEach(id=>$(id).addEventListener('input',update));update();
  $('print-send').addEventListener('click',()=>{const fs=selected(),name=$('print-customer').value.trim();if(!name||!fs.length){alert('Escribe tu nombre y selecciona al menos un archivo.');return;}const pages=Number($('print-pages').value),copies=Number($('print-copies').value);if(pages<1||copies<1)return alert('Indica páginas y copias válidas.');const total=rate('print')==null?null:rate('print')*pages*copies;const msg=`Hola, soy ${name}. Solicito IMPRESIÓN.\nTipo: ${$('print-color').value}\nCaras: ${$('print-sides').value}\nColor del cuadernillo: ${$('print-booklet').value}\nPáginas: ${pages}\nCopias: ${copies}\nArchivos: ${fs.map(f=>f.name).join(', ')}\nObservaciones: ${$('print-notes').value||'Ninguna'}\nAdjuntaré los archivos manualmente en WhatsApp.`;send(msg,'print',{name,color:$('print-color').value,sides:$('print-sides').value,booklet:$('print-booklet').value,pages,copies,notes:$('print-notes').value,filenames:fs.map(f=>f.name)},fs,total).then(ok=>{if(ok)downloads($('print-downloads'),fs);});});
 }
 const bindInput=$('bind-file');
 if(bindInput){
  let file=null;bindInput.addEventListener('change',()=>{file=bindInput.files[0]||null;$('bind-file-name').textContent=file?file.name:'';});
  const update=()=>{const qty=Number($('bind-copies').value),total=rate('binding')==null?null:rate('binding')*qty;$('bind-summary').textContent=`${$('bind-style').value} · Color: ${$('bind-cover').value} · ${qty} ejemplar(es) · Archivo: ${file?.name||'Sin seleccionar'}`;};
  ['bind-style','bind-cover','bind-copies'].forEach(id=>$(id).addEventListener('input',update));update();
  $('bind-send').addEventListener('click',()=>{const name=$('bind-customer').value.trim(),qty=Number($('bind-copies').value);if(!name||!file)return alert('Escribe tu nombre y selecciona el archivo.');if(qty<1)return alert('Indica una cantidad válida.');const total=rate('binding')==null?null:rate('binding')*qty;const msg=`Hola, soy ${name}. Solicito ENCUADERNADO.\nTipo: ${$('bind-style').value}\nColor del cuadernillo: ${$('bind-cover').value}\nEjemplares: ${qty}\nArchivo: ${file.name}\nObservaciones: ${$('bind-notes').value||'Ninguna'}\nAdjuntaré el archivo manualmente en WhatsApp.`;send(msg,'binding',{name,style:$('bind-style').value,cover:$('bind-cover').value,copies:qty,notes:$('bind-notes').value,filename:file.name},[file],total).then(ok=>{if(ok)downloads($('bind-downloads'),[file]);});});
 }
 const cover=$('cover-form')||$('cover-notebook');
 if(cover){
  const update=()=>{const q=Number($('cover-quantity').value),r=rate('cover'),total=r!=null&&q>0?r*q:null;$('cover-summary').textContent=`${$('cover-notebook').value} · Hojas: ${$('cover-pages-color').value} · ${$('cover-material').value} · ${$('cover-pasta').value} · ${$('cover-sheets').value} · ${q} libreta(s)`;};
  ['cover-notebook','cover-pages-color','cover-material','cover-pasta','cover-sheets','cover-quantity'].forEach(id=>$(id).addEventListener('input',update));update();
  $('cover-send').addEventListener('click',()=>{const name=$('cover-customer').value.trim(),q=Number($('cover-quantity').value);if(!name||q<1)return alert('Escribe tu nombre e indica una cantidad válida.');const total=rate('cover')==null?null:rate('cover')*q;send(`Hola, soy ${name}. Solicito FORRADO DE LIBRETAS.\nTipo: ${$('cover-notebook').value}\nColor de hojas: ${$('cover-pages-color').value}\nMaterial: ${$('cover-material').value}\nPasta: ${$('cover-pasta').value}\nCantidad de hojas: ${$('cover-sheets').value}\nCantidad de libretas: ${q}`,'cover',{name,notebook:$('cover-notebook').value,pagesColor:$('cover-pages-color').value,material:$('cover-material').value,pasta:$('cover-pasta').value,sheets:$('cover-sheets').value,quantity:q},[],total);});
 }
 async function loadFlowers(){
  const target=$('flower-options'); if(!target)return;
  const colors=[
    {id:'azul',name:'Azul',hex:'#3d83d5',quantity:0},
    {id:'rosa',name:'Rosa',hex:'#ed9ebd',quantity:0},
    {id:'cafe',name:'Café',hex:'#8b5e3c',quantity:0},
    {id:'naranja',name:'Naranja',hex:'#ef8b35',quantity:0},
    {id:'morado',name:'Morado',hex:'#9668c9',quantity:0},
    {id:'rojo',name:'Rojo',hex:'#d84c58',quantity:0}
  ];
  const safe=id=>String(id).replace(/[^a-z]/g,'');
  const sample=(c,kind)=>`assets/flores/${kind}-${safe(c.id)}.svg`;
  target.innerHTML=`
    <div class="flower-config-group"><h3>1. Colores de papel coreano</h3>
      <div class="flower-material-options flower-paper-options">
      ${colors.map(c=>`<label class="flower-material-option flower-swatch-card"><input type="radio" name="flower-paper" value="${c.id}"><span><img src="${sample(c,'papel')}" alt="Muestra de papel coreano color ${c.name}"><small>${c.name}</small></span></label>`).join('')}
      </div>
    </div>
    <div class="flower-config-group"><h3>2. Colores de listón y cantidad de flores</h3>
      <div class="flower-ribbon-options">
      ${colors.map(c=>`<div class="flower-ribbon-option flower-swatch-card"><label class="flower-material-option"><input type="checkbox" class="flower-ribbon-check" value="${c.id}"><span><img src="${sample(c,'liston')}" alt="Muestra de listón color ${c.name}"><small>${c.name}</small></span></label><label class="flower-ribbon-quantity-label">Cantidad<input class="flower-ribbon-quantity" type="number" min="1" max="1000" value="1" disabled aria-label="Cantidad de flores de listón ${c.name}"></label></div>`).join('')}
      </div>
    </div>
    <label for="flower-extra-notes">Detalles adicionales (opcional)</label><textarea id="flower-extra-notes" rows="2" placeholder="Ej. distribución de colores, dedicatoria o indicaciones especiales"></textarea>`;
  target.querySelectorAll('.flower-ribbon-check').forEach(check=>check.addEventListener('change',()=>{
    const qty=check.closest('.flower-ribbon-option').querySelector('.flower-ribbon-quantity');qty.disabled=!check.checked;
  }));
  const update=()=>{
    const chosen=[...target.querySelectorAll('.flower-ribbon-check:checked')].map(check=>({ribbonId:check.value,name:colors.find(c=>c.id===check.value)?.name||check.value,quantity:Number(check.closest('.flower-ribbon-option').querySelector('.flower-ribbon-quantity').value)}));
    const paper=target.querySelector('input[name="flower-paper"]:checked');
    const paperName=paper?colors.find(c=>c.id===paper.value)?.name:'Sin seleccionar';
    const total=chosen.reduce((sum,item)=>sum+item.quantity,0);
    $('flower-summary').textContent=`Papel coreano: ${paperName} · ${chosen.map(c=>`${c.name}: ${c.quantity}`).join(' | ')||'Sin listones seleccionados'} · Total: ${total} flores`;
  };
  target.addEventListener('change',update);target.addEventListener('input',update);update();
  $('flower-send').addEventListener('click',()=>{
    const name=$('flower-customer').value.trim();
    const chosen=[...target.querySelectorAll('.flower-ribbon-check:checked')].map(check=>({ribbonId:check.value,name:colors.find(c=>c.id===check.value)?.name||check.value,quantity:Number(check.closest('.flower-ribbon-option').querySelector('.flower-ribbon-quantity').value)}));
    const paper=target.querySelector('input[name="flower-paper"]:checked');
    const notes=target.querySelector('#flower-extra-notes')?.value.trim()||'';
    if(!name)return alert('Escribe tu nombre para continuar.');
    if(!paper)return alert('Selecciona el color de papel coreano.');
    if(!chosen.length)return alert('Selecciona al menos un color de listón e indica la cantidad de flores.');
    if(chosen.some(item=>!Number.isInteger(item.quantity)||item.quantity<1||item.quantity>1000))return alert('Revisa las cantidades de flores de cada color (de 1 a 1000).');
    const paperName=colors.find(c=>c.id===paper.value)?.name||paper.value;
    const total=chosen.reduce((sum,item)=>sum+item.quantity,0);
    const ribbonLines=chosen.map(item=>`- ${item.name}: ${item.quantity} flor(es)`).join('\n');
    const details={name,paperId:paper.value,paperName:`Papel coreano ${paperName}`,ribbons:chosen.map(({ribbonId,quantity})=>({ribbonId,quantity})),customRibbons:'',customPaper:'',notes,quantity:total};
    const message=`Hola, soy ${name}. Quiero hacer un PEDIDO DE COMPRA DE FLORES ETERNAS.\n\nPapel coreano: ${paperName}\nColores de listón y cantidades:\n${ribbonLines}\nTotal de flores: ${total}\n${notes?`Detalles adicionales: ${notes}\n`:''}\nQuedo pendiente de confirmar disponibilidad y precio.`;
    send(message,'flowers',details,[],null);
  });
 }
 loadFlowers();
})();