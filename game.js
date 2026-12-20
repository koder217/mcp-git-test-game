(function () {
  var dot = document.getElementById('dot');
  var field = document.getElementById('field');
  var out = document.getElementById('score');
  var score = 0;
  function move() {
    dot.style.left = Math.random() * (field.clientWidth - 40) + 'px';
    dot.style.top = Math.random() * (field.clientHeight - 40) + 'px';
  }
  dot.addEventListener('click', function () { score++; out.textContent = score; move(); });
  move();
})();
