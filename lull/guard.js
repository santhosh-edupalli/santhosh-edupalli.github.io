/* If the site cannot start, say so. Kept apart from the rest so it still works when the rest does not arrive. */
(function () {
  var failed = false, shown = false;
  function shut() { var l = document.querySelector('.load'); return l && !l.classList.contains('done') ? l : null; }
  function show() {
    var l = shut(); if (!l || shown) return; shown = true;
    var box = document.createElement('div'), line = document.createElement('p'), more = document.createElement('p'), again = document.createElement('button'), mail = document.createElement('a');
    box.className = 'failed'; box.setAttribute('role', 'alert'); line.textContent = 'Lull did not open.'; more.append('Try again, or write to ', mail, '.');
    mail.href = 'mailto:hello@lull.example'; mail.textContent = 'hello@lull.example'; again.textContent = 'Reload'; again.onclick = function () { location.reload(); };
    box.append(line, more, again); document.body.append(box);
  }
  addEventListener('error', function (e) { if ((e.target && e.target.tagName === 'SCRIPT') || e.error) { failed = true; setTimeout(show, 5000); } }, true);
  setTimeout(show, 30000);
  /* it did open after all, only late */
  setInterval(function () { var b = document.querySelector('.failed'); if (b && !shut()) b.remove(); }, 1000);
})();
