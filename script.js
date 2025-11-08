
const bellBtn = document.getElementById('bell-btn');
const popup = document.getElementById('popup');
const closeBtn = document.getElementById('close-popup');


bellBtn.addEventListener('click', () => {
  popup.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  popup.style.display = 'none';
});


setTimeout(() => {
  popup.style.display = 'none';
}, 5000);


const userIcon = document.getElementById('userIcon');
const dropdownMenu = document.getElementById('dropdownMenu');

userIcon.addEventListener('click', () => {
  dropdownMenu.classList.toggle('show');
});

// Close dropdown if clicked outside
window.addEventListener('click', (e) => {
  if (!userIcon.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove('show');
  }
});
