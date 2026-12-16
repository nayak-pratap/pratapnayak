/* Shared navigation: edit this list once, every page updates. */
(function () {
  var L = [
    ['/tools', '← Tool library'],
    ['index.html', 'Home'],
    ['spc.html', 'SPC'], ['fmea.html', 'FMEA'], ['sigma.html', 'DPMO'], ['pareto.html', 'Pareto'],
    ['oee.html', 'OEE and takt'], ['vsm.html', 'VSM'], ['selector.html', 'Selector']
  ];
  var here = (location.pathname.split('/').pop() || 'index.html');
  var el = document.getElementById('nav');
  if (!el) return;
  el.innerHTML = L.map(function (x) {
    return '<a href="' + x[0] + '"' + (x[0] === here ? ' aria-current="page"' : '') + '>' + x[1] + '</a>';
  }).join('');
})();
