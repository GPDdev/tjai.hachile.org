const statusMessage = document.getElementById('copy-status');
let resetTimer;
let activeButton;

function resetFeedback() {
  if (activeButton) {
    activeButton.classList.remove('copied');
    activeButton.querySelector('span').textContent = '复制';
  }
  statusMessage.textContent = '';
}

async function copyNumber(event) {
  const button = event.currentTarget;
  const row = button.closest('.group-row');
  const number = row.querySelector('.group-number');
  const name = row.querySelector('h3').textContent;
  clearTimeout(resetTimer);
  resetFeedback();
  activeButton = button;

  try {
    await navigator.clipboard.writeText(number.textContent);
    if (activeButton !== button) return;
    button.classList.add('copied');
    button.querySelector('span').textContent = '已复制';
    statusMessage.textContent = `已复制${name}群号 ${number.textContent}`;
  } catch {
    if (activeButton !== button) return;
    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(number);
      selection.removeAllRanges();
      selection.addRange(range);
    }
    statusMessage.textContent = `请手动复制${name}群号 ${number.textContent}`;
  }
  resetTimer = window.setTimeout(resetFeedback, 3200);
}

for (const button of document.querySelectorAll('.copy')) {
  button.hidden = false;
  button.addEventListener('click', copyNumber);
}
