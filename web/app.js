const form = document.querySelector('form');
const error = document.getElementById('error');
const notice = document.getElementById('notice');
const button = form.querySelector('button[type="submit"]');
let next = 105;

function save(title) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (title === 'Fail me') {
        reject(new Error('Retry save'));
      } else {
        resolve(title);
      }
    }, 400);
  });
}

function appendCard(title, priority) {
  const id = `R-${next++}`;
  const card = document.createElement('article');
  const heading = document.createElement('h3');
  const priorityLine = document.createElement('p');
  heading.textContent = `${id} · ${title}`;
  priorityLine.textContent = `Priority: ${priority}`;
  card.append(heading);
  card.append(priorityLine);
  document.querySelector('.tickets').append(card);
  return id;
}

function setSaving(saving) {
  button.disabled = saving;
  form.elements.namedItem('title').readOnly = saving;
  form.elements.namedItem('priority').disabled = saving;
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (button.disabled) {
    return;
  }

  notice.textContent = '';
  const data = new FormData(form);
  const title = String(data.get('title') ?? '').trim();
  const priority = data.get('priority');
  if (title.length < 5 || title.length > 80) {
    error.textContent = 'Title must contain between 5 and 80 characters.';
    return;
  }
  error.textContent = '';

  setSaving(true);
  notice.textContent = 'Saving…';
  try {
    const savedTitle = await save(title);
    const id = appendCard(savedTitle, priority);
    form.reset();
    notice.textContent = `${id} saved.`;
  } catch (saveError) {
    notice.textContent = saveError.message;
  } finally {
    setSaving(false);
  }
});
