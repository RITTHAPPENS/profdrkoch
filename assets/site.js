(function(){
  /* eTermio: hier den Buchungslink der Praxis eintragen. Solange er leer ist,
     führen alle Buchungsknöpfe zum Abschnitt "Termin" auf dieser Seite. */
  var ETERMIO_URL = '';
  if (ETERMIO_URL) {
    document.querySelectorAll('[data-termin]').forEach(function(a){
      a.href = ETERMIO_URL; a.target = '_blank'; a.rel = 'noopener';
    });
  }

  /* Bogendraht im Ablauf: zeichnet sich einmal, wenn der Abschnitt erscheint */
  var draht = document.getElementById('draht');
  if ('IntersectionObserver' in window && draht) {
    draht.classList.add('bereit');
    new IntersectionObserver(function(e, obs){
      if (e[0].isIntersecting) { draht.classList.add('da'); obs.disconnect(); }
    }, { threshold: 0.35 }).observe(draht);
  }

  /* Seitennavigation: markiert den Abschnitt, der gerade im Blick ist */
  var links = {};
  document.querySelectorAll('.spange a').forEach(function(a){ links[a.dataset.ziel] = a; });
  if ('IntersectionObserver' in window) {
    var beob = new IntersectionObserver(function(eintraege){
      eintraege.forEach(function(e){
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function(k){ links[k].removeAttribute('aria-current'); });
        links[e.target.id] && links[e.target.id].setAttribute('aria-current','true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function(id){ var el = document.getElementById(id); el && beob.observe(el); });
  }

  /* Mobiles Menü */
  var burger = document.getElementById('burger');
  var mobil = document.getElementById('mobilmenue');
  function setze(offen){
    mobil.classList.toggle('offen', offen);
    document.documentElement.classList.toggle('menue-offen', offen);
    burger.setAttribute('aria-expanded', offen ? 'true' : 'false');
    burger.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
  }
  burger.addEventListener('click', function(){ setze(!mobil.classList.contains('offen')); });
  mobil.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setze(false); }); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setze(false); });
})();
(function(){
  /* Teamvideo: bei reduzierter Bewegung nur das Standbild zeigen */
  var v = document.getElementById('teamvideo');
  if (v && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    v.removeAttribute('autoplay'); v.pause();
  }
})();
(function(){
  /* Leistungsübersicht: Filter nach Alter */
  var liste = document.getElementById('hub-liste');
  if (!liste) return;
  var knoepfe = document.querySelectorAll('.hub-filter button');
  var anzahl = document.getElementById('hub-anzahl');
  knoepfe.forEach(function(k){
    k.addEventListener('click', function(){
      var f = k.dataset.filter, n = 0;
      knoepfe.forEach(function(b){ b.setAttribute('aria-pressed', b === k ? 'true' : 'false'); });
      liste.querySelectorAll('li[data-fuer]').forEach(function(li){
        var zeigen = f === 'alle' || li.dataset.fuer.split(' ').indexOf(f) > -1;
        li.hidden = !zeigen; if (zeigen) n++;
      });
      anzahl.textContent = n;
    });
  });
})();

/* Bewerbungsformular (Prototyp: es wird nichts versendet) */
(function(){
  var f=document.getElementById('bewerbung'); if(!f) return;
  var status=f.querySelector('.formular-status');
  f.addEventListener('submit',function(e){
    e.preventDefault(); var ok=true, erstes=null;
    f.querySelectorAll('[required]').forEach(function(el){
      var gut=el.type==='checkbox'?el.checked:(el.value.trim()!=='' && (el.type!=='email'||/^\S+@\S+\.\S+$/.test(el.value)));
      var box=el.closest('.feld')||el.closest('.check'); box.classList.toggle('fehler',!gut);
      el.setAttribute('aria-invalid',gut?'false':'true');
      if(!gut){ok=false; erstes=erstes||el;}
    });
    if(!ok){status.textContent='Bitte füllen Sie die markierten Felder aus.';status.classList.add('fehler');erstes.focus();return;}
    status.classList.remove('fehler');
    status.textContent='Vielen Dank! Ihre Bewerbung ist bei uns angekommen. Wir melden uns zeitnah.';
    f.reset();
  });
})();
