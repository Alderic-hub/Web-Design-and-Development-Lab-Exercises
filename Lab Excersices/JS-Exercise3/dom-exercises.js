// Exercise 1: Create 4 span elements inside #container
const container = document.getElementById('container');
for (let i = 1; i <= 4; i++) {
    const span = document.createElement('span');
    span.textContent = 'Item ' + i;
    container.appendChild(span);
}

// Make all spans bold
const spans = document.querySelectorAll('#container span');
spans.forEach(function(span) {
    span.style.fontWeight = 'bold';
});

// Exercise 2: Toggle #text visibility on #myButton click
const button = document.getElementById('myButton');
const text = document.getElementById('text');

button.addEventListener('click', function() {
    if (text.style.display === 'none') {
        text.style.display = 'block';
    } else {
        text.style.display = 'none';
    }
    console.log(text.style.display);
});
