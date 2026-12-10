(function () {
  // меню: фон при прокрутке и бургер на мобильных
  var menu = document.querySelector('.t-menu');
  function onScroll() { menu.classList.toggle('scrolled', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll); onScroll();
  var burger = document.querySelector('.t-burger');
  if (burger) burger.addEventListener('click', function () { menu.classList.toggle('open'); });

  // появление блоков при прокрутке
  var els = document.querySelectorAll('.t-animate');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('t-animated'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('t-animated'); });
  }

  // аккордеон
  document.querySelectorAll('.t-acc__head').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentNode, body = item.querySelector('.t-acc__body');
      var open = item.classList.toggle('open');
      body.style.maxHeight = open ? body.scrollHeight + 'px' : null;
    });
  });

  // тест
  var quiz = document.getElementById('quiz');
  if (quiz) quiz.addEventListener('submit', function (e) {
    e.preventDefault();
    var qs = quiz.querySelectorAll('.t-q'), score = 0, answered = 0;
    qs.forEach(function (q) {
      var c = q.querySelector('input:checked');
      if (c) { answered++; if (c.value === '1') score++; }
    });
    var out = document.getElementById('quiz-result');
    if (answered < qs.length) { out.textContent = 'Пожалуйста, ответьте на все вопросы'; return; }
    var msg = score === qs.length ? 'Отлично! Вы хорошо защищаете свои данные.'
      : score >= 3 ? 'Неплохо, но некоторые привычки стоит пересмотреть.'
      : 'Рекомендуем начать с надёжных паролей и двухфакторной аутентификации.';
    out.textContent = 'Ваш результат: ' + score + ' из ' + qs.length + '. ' + msg;
  });

})();
