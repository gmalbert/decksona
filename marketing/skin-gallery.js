const dialog = document.querySelector('.skin-preview-dialog');

if (dialog && typeof dialog.showModal === 'function') {
  const title = dialog.querySelector('h2');
  const image = dialog.querySelector('img');
  const description = dialog.querySelector('p');
  const closeButton = dialog.querySelector('button');

  document.querySelector('.skin-gallery').addEventListener('click', (event) => {
    const link = event.target.closest('.skin-preview-link');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.textContent = link.querySelector('strong').textContent;
    image.src = link.href;
    image.alt = title.textContent + ' in the Decksona player';
    description.textContent = link.querySelector('.skin-card-description').textContent;
    dialog.showModal();
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
