const Button = document.querySelector('.sug')
const but1 = document.querySelector('.button1')
const but2 = document.querySelector('.button2')
const but3 = document.querySelector('.button3')

const link = 'https://ru.wikipedia.org/w/index.php?search=cats+animal&title=Служебная:Поиск&go=Перейти&ns0=1'

but1.addEventListener('click', () => {
  window.location.href = link;
})

but2.addEventListener('click', () => {
  window.location.href = link;
})

but3.addEventListener('click', () => {
  window.location.href = link;
})

//const targetUrl = 'https://ваш-сайт.ru/feedback';

  Button.addEventListener('click', function() {
    const suggestion = prompt('Что вы хотите добавить на сайт?');
    if (suggestion && suggestion.trim() !== '') {

    } else {
      alert('Вы ничего не ввели.');
    }
  });