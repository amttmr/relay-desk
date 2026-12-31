const form = document.querySelector('form');
const error = document.getElementById('error');
let next = 105;

form.addEventListener('submit', event => {
  event.preventDefault();

  const data = new FormData(form);
  const title = String(data.get('title') ?? '').trim();
  const priority = data.get('priority');
  if (title.length < 5 || title.length > 80) {
    error.textContent = 'Title must contain between 5 and 80 characters.';
    return;
  }
  error.textContent = '';

  const card = document.createElement('article');
  const heading = document.createElement('h3');
  const priorityLine = document.createElement('p');
  heading.textContent = `R-${next++} · ${title}`;
  priorityLine.textContent = `Priority: ${priority}`;
  card.append(heading);
  card.append(priorityLine);
  document.querySelector('.tickets').append(card);

  form.reset();
});
