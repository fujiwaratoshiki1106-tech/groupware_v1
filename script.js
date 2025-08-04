const widgets = document.querySelectorAll('.widget');
let currentIndex = 0;

function showWidget(index) {
  widgets.forEach((widget, i) => {
    widget.classList.toggle('active', i === index);
  });
}

document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + widgets.length) % widgets.length;
  showWidget(currentIndex);
});

document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % widgets.length;
  showWidget(currentIndex);
});

showWidget(currentIndex);
