const nextButton = document.getElementById('nextButton');
const card = document.querySelector('.card');

const messages = [
  "From the moment I met you, I knew you were special. 🌟",
  "Your smile lights up my day. 😊",
  "Every moment with you is a gift. 🎁",
  "I love you more than words can express. ❤️",
  "I am truely Forever yours. 💍"
];

let index = 0;

nextButton.addEventListener('click', () => {
  if (index < messages.length) {
    card.querySelector('p').textContent = messages[index];
    index++;
  } else {
    card.querySelector('p').textContent = " I love you! ❤️";
    nextButton.style.display = 'none';
  }
});
