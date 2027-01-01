// Site menu, shared by index.html and lfbc.html
(function(){
  const iphone=`
    <section>
      <h3>iPhone (Safari)</h3>
      <ol>
        <li>Tap the Share button (a square with an up arrow). If you don’t see it, tap the three dots first.</li>
        <li>Scroll down and tap “Add to Home Screen”.</li>
        <li>Tap “Add”.</li>
      </ol>
    </section>`;
  const android=`
    <section>
      <h3>Android (Chrome)</h3>
      <ol>
        <li>Tap the three dots at the top right.</li>
        <li>Tap “Add to Home screen”.</li>
        <li>Tap “Install” or “Add” to confirm.</li>
      </ol>
    </section>`;
  const steps=/Android/i.test(navigator.userAgent)?android+iphone:iphone+android;

  document.body.insertAdjacentHTML("afterbegin",`
    <button class="menu-toggle" id="menuToggle" aria-label="Menu" aria-expanded="false" aria-controls="siteMenu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <nav class="site-menu" id="siteMenu" aria-label="Site menu" hidden>
      <a href="mailto:ideas@mcheyneplan.com">Contact us</a>
      <button type="button" id="bgToggle"></button>
      <button type="button" id="installOpen">Add to home screen</button>
    </nav>
    <dialog class="install" id="install" aria-labelledby="installTitle">
      <div class="install-head">
        <h2 id="installTitle">Add to home screen</h2>
        <button type="button" class="install-close" id="installClose" aria-label="Close"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg></button>
      </div>${steps}
    </dialog>`);

  const toggle=document.getElementById("menuToggle");
  const menu=document.getElementById("siteMenu");
  const installOpen=document.getElementById("installOpen");
  const install=document.getElementById("install");

  // Already opened from the home screen, so there is nothing to add
  if(navigator.standalone||matchMedia("(display-mode: standalone)").matches) installOpen.hidden=true;

  function setMenu(open){
    menu.hidden=!open;
    toggle.setAttribute("aria-expanded",String(open));
  }
  toggle.addEventListener("click",function(){ setMenu(menu.hidden); });
  document.addEventListener("click",function(e){
    if(!toggle.contains(e.target)&&!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&!menu.hidden){ setMenu(false); toggle.focus(); }
  });
  menu.addEventListener("click",function(e){
    if(e.target.closest("a,button")) setMenu(false);
  });

  // The page script applies the saved setting on load; this switches it
  const bgToggle=document.getElementById("bgToggle");
  function labelBg(){
    bgToggle.textContent=document.body.classList.contains("no-bg")?"Show background image":"Hide background image";
  }
  labelBg();
  bgToggle.addEventListener("click",function(){
    document.body.classList.toggle("no-bg");
    localStorage.setItem("bgOn",!document.body.classList.contains("no-bg"));
    labelBg();
  });

  installOpen.addEventListener("click",function(){ install.showModal(); });
  document.getElementById("installClose").addEventListener("click",function(){ install.close(); });
  install.addEventListener("click",function(e){
    const r=install.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) install.close();
  });

  // Home screen apps stay open in the background with no refresh button,
  // so reload when the visitor comes back on a new day
  const loadedOn=new Date().toDateString();
  document.addEventListener("visibilitychange",function(){
    if(!document.hidden&&new Date().toDateString()!==loadedOn) location.reload();
  });
})();
