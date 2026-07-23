const tokens = document.querySelectorAll('.token');
const dropSlots = document.querySelectorAll('.drop-slot');
const resetButton = document.getElementById('resetButton');
const saveButton = document.getElementById('saveButton');
const reflectionText = document.getElementById('reflectionText');
const attemptsList = document.getElementById('attemptsList');
const topInput = document.getElementById('top-input');

let draggedValue = null;
let draggedId = null;

tokens.forEach(token => {
  token.addEventListener('dragstart', event => {
    draggedValue = token.dataset.value;
    draggedId = token.id || `token-${draggedValue}-${Math.random()}`;
    token.id = draggedId;
    event.dataTransfer.setData('text/plain', JSON.stringify({ value: draggedValue, id: draggedId }));
    event.dataTransfer.effectAllowed = 'move';
  });
});

dropSlots.forEach(slot => {
  slot.addEventListener('dragover', event => {
    if (slot.dataset.filled !== 'true') {
      event.preventDefault();
      slot.classList.add('drag-over');
    }
  });

  slot.addEventListener('dragleave', () => {
    slot.classList.remove('drag-over');
  });

  slot.addEventListener('drop', event => {
    event.preventDefault();
    slot.classList.remove('drag-over');

    if (slot.dataset.filled === 'true') return;

    const data = event.dataTransfer.getData('text/plain');
    if (!data) return;

    let parsed;
    try {
      parsed = JSON.parse(data);
    } catch (error) {
      return;
    }

    if (!parsed.value || !parsed.id) return;

    slot.textContent = parsed.value;
    slot.dataset.filled = 'true';
    slot.classList.add('filled');

    const source = document.getElementById(parsed.id);
    if (source) {
      source.style.visibility = 'hidden';
      source.draggable = false;
    }
  });
});

function resetAttempt() {
  dropSlots.forEach(slot => {
    slot.textContent = '';
    slot.dataset.filled = 'false';
    slot.classList.remove('filled', 'drag-over');
  });

  tokens.forEach(token => {
    token.style.visibility = 'visible';
    token.draggable = true;
  });

  document.querySelectorAll('.upper-input').forEach(input => {
    input.value = '';
  });

  reflectionText.value = '';
}

resetButton.addEventListener('click', resetAttempt);

saveButton.addEventListener('click', () => {
  const usedNumbers = Array.from(dropSlots).map(slot => slot.textContent.trim() || '-');
  const topValue = topInput.value.trim() || '-';
  const reflection = reflectionText.value.trim() || '-';

  const listItem = document.createElement('li');
  listItem.className = 'attempt-item';
  listItem.innerHTML = `
    <strong>Orden usado:</strong> ${usedNumbers.join(', ')}<br>
    <strong>Número en la cima:</strong> ${topValue}<br>
    <strong>Reflexión:</strong> ${reflection}
  `;

  attemptsList.appendChild(listItem);
  reflectionText.value = '';
});

resetAttempt();
