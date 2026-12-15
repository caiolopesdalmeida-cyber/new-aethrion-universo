(() => {
  const data=window.AETHRION_DATA||{};
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const reveal=(root=document)=>{
    const nodes=root.querySelectorAll(".revelar");
    if(reduced||!("IntersectionObserver"in window)){nodes.forEach(n=>n.classList.add("visivel"));return;}
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("visivel");observer.unobserve(entry.target);}
    }),{threshold:.06});
    nodes.forEach(node=>observer.observe(node));
  };
  const renderCards=(selector,items,type)=>{
    const host=document.querySelector(selector);if(!host||!Array.isArray(items))return;
    host.innerHTML=items.map(item=>{
      const title=esc(item.title||item.name);
      const subtitle=item.epithet?'<small>'+esc(item.epithet)+'</small>':
        (type==="personagem"?'<small class="nota-pendente">Epíteto não informado no briefing</small>':"");
      const quote=item.quote?'<blockquote>“'+esc(item.quote)+'”</blockquote>':
        (type==="personagem"?'<p class="nota-pendente">Citação canônica pendente de transcrição.</p>':"");
      const text=item.text?'<p>'+esc(item.text)+'</p>':
        (item.pending?'<p class="nota-pendente">'+esc(item.pending)+'</p>':"");
      return '<article class="'+type+'__card revelar"><h3>'+title+'</h3>'+subtitle+(quote||text)+'</article>';
    }).join("");
    reveal(host);
  };
  renderCards("[data-lore]",data.lore,"lore");
  renderCards("[data-characters]",data.characters,"personagem");
  const songs=document.querySelector("[data-songs]");
  if(songs&&Array.isArray(data.songs)){
    songs.innerHTML=data.songs.map((song,i)=>'<details class="canto revelar" '+(i===0?"open":"")+'><summary>'+esc(song.title)+'</summary><blockquote><p>'+esc(song.excerpt).replace(/\\n/g,"<br>")+'</p></blockquote><cite>— '+esc(song.source)+'</cite></details>').join("");
    reveal(songs);
  }
  const synopsis=document.querySelector("[data-sinopse]");
  if(synopsis&&data.book)synopsis.textContent=data.book.synopsis;
  const symbol=document.querySelector("[data-symbol]");
  if(symbol&&data.symbol){
    const s=data.symbol;
    symbol.innerHTML='<p><strong>Campo:</strong> '+esc(s.field)+'.</p>'+
      '<p><strong>Ouroboros:</strong> '+esc(s.ouroboros)+'.</p>'+
      '<p><strong>Árvore:</strong> '+esc(s.tree)+'.</p>'+
      '<p><strong>Coroa:</strong> '+esc(s.crown)+'.</p>'+
      '<p><strong>Inscrição:</strong> '+esc(s.inscription)+'.</p>'+
      '<p><strong>Criado por:</strong> '+esc(s.creator)+'.</p>';
  }
  const button=document.querySelector(".menu-toggle"),nav=document.querySelector(".topo__nav");
  if(button&&nav){
    button.addEventListener("click",()=>{
      const open=button.getAttribute("aria-expanded")!=="true";
      button.setAttribute("aria-expanded",String(open));nav.classList.toggle("aberto",open);
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
      nav.classList.remove("aberto");button.setAttribute("aria-expanded","false");
    }));
    document.addEventListener("keydown",e=>{
      if(e.key==="Escape"){nav.classList.remove("aberto");button.setAttribute("aria-expanded","false");}
    });
  }
  const sound=document.getElementById("btnSom");
  if(sound&&window.Coracao){
    sound.addEventListener("click",async()=>{
      const active=await Coracao.alternar();
      sound.classList.toggle("ativo",active);
      sound.setAttribute("aria-pressed",String(active));
      sound.setAttribute("aria-label",active?"Desativar som ambiente":"Ativar som ambiente");
    });
  }
  const form=document.getElementById("form-corvos");
  if(form)form.addEventListener("submit",event=>{
    event.preventDefault();
    const email=document.getElementById("email-corvo").value.trim();
    const msg=document.getElementById("corvos-msg");
    if(!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){
      msg.textContent="Um despacho precisa de um endereço que os Corvos reconheçam.";return;
    }
    msg.textContent="O endereço foi validado neste navegador, mas o endpoint dos Corvos ainda não está conectado. Nenhum despacho foi enviado.";
  });
  document.querySelectorAll("[data-ano]").forEach(n=>n.textContent=new Date().getFullYear());
  const revisit=document.querySelector("[data-revisitar]");
  if(revisit)revisit.addEventListener("click",event=>{
    event.preventDefault();try{sessionStorage.removeItem("aethrion-cruzou");}catch(_){}
    location.href="index.html?limiar=1";
  });
  reveal();
})();