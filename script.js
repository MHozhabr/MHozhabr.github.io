
(function(){
  var saved = localStorage.getItem('theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-mode');
  }
  var btn = document.getElementById('theme-toggle');
  function icon(){ btn.textContent = document.body.classList.contains('dark-mode') ? '\u2600' : '\u263E'; }
  icon();
  btn.addEventListener('click', function(){
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    icon();
  });
  var dl = document.getElementById('download-cv');
  if (dl) {
    dl.addEventListener('click', function(e){
      e.preventDefault();
      fetch('motahareh-hozhabr-yousefi-resume.pdf.b64').then(function(r){return r.text();}).then(function(t){
        var bin = atob(t.replace(/\s/g,''));
        var bytes = new Uint8Array(bin.length);
        for (var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);
        var url = URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
        var a = document.createElement('a');
        a.href=url; a.download='motahareh-hozhabr-yousefi-resume.pdf'; a.click();
        setTimeout(function(){URL.revokeObjectURL(url);},4000);
      }).catch(function(){ window.location.href='motahareh-hozhabr-yousefi-resume.pdf.b64'; });
    });
  }
})();
