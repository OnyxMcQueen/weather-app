const form = document.querySelector('.search-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const rawInput = event.target.elements['user-weather-input'].value;
  console.log(rawInput);
})