// The plan of the water utility. A pattern that is taken out leaves its place empty, and the path it kept closed is drawn in red. Under the plan the six exercises of Bunyan
// show which of the 32 patterns each of them takes.
(function () {
  'use strict';
  var plan = document.getElementById('plan'), rows = plan.querySelectorAll('.ten li'), say = plan.querySelector('.say'), out = '';
  function show(k) {
    out = out === k ? '' : k; plan.className = plan.className.replace(/ ?o\d+/g, '') + (out ? ' o' + out : '');
    rows.forEach(function (li) { var on = li.getAttribute('data-n') === out; li.classList.toggle('open', on); li.querySelector('button').setAttribute('aria-pressed', on); });
    // on a phone the plan is taller than the screen, so what is said of a pattern stays at the foot of it
    var li = plan.querySelector('.ten .open'); say.innerHTML = li ? '<strong>' + li.querySelector('span').innerHTML + '</strong>' + li.querySelector('div').innerHTML : '';
  }
  plan.classList.add('live');
  rows.forEach(function (li) { li.querySelector('button').addEventListener('click', function () { show(li.getAttribute('data-n')); }); });
  plan.querySelectorAll('.nb').forEach(function (g) { g.addEventListener('click', function () { show(g.getAttribute('data-n')); }); });
  var all = document.querySelector('.all');
  if (all) all.addEventListener('change', function (e) { var i = +e.target.value; all.querySelectorAll('li[data-in]').forEach(function (li) { li.className = li.getAttribute('data-in').charAt(i); }); });
})();
