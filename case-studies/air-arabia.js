(() => {
  const viewer = document.getElementById('viewer');
  const slider = document.getElementById('split');
  function setSplit(amount) {
    slider.value = amount;
    viewer.style.setProperty('--cut', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '% before, ' + (100 - slider.value) + '% after');
  }
  slider.addEventListener('input', () => setSplit(slider.value));
  document.getElementById('original').onclick = () => setSplit(100);
  document.getElementById('new').onclick = () => setSplit(0);
  setSplit(slider.value);

  const buttons = [...document.querySelectorAll('.choices button')];
  const design = document.getElementById('design');
  const frame = document.querySelector('.screen');
  const copy = document.getElementById('rationale');
  const descriptions = [
    copy.textContent,
    'For someone who knows the route, the form comes first. The recent search below it lets a traveller pick up where they left off. The split layout costs an extra row of fields.',
    'A traveller with AED 500 to spend can compare one-way fares from Sharjah before choosing a city. This layout needs current prices and clearly stated baggage rules.',
    'I used the train journey through Sri Lanka to introduce a flight to Colombo. The suggested destination saves a step for some travellers and creates one for everyone going elsewhere.',
    'For a signed-in visitor with a booking, I put the itinerary first. Baggage, date changes and help sit together. Search moves down, so I’d reserve this view for confirmed trips.',
    'Some travellers know they want a beach before they know which airport to fly to. This layout turns that preference into a suggested route that can still be changed.',
    'A seven-day comparison puts a price on flexibility. In this example, leaving on Thursday instead of Friday saves AED 50. I’d compare the same fare type across the week.'
  ];
  const heights = [2632, 2570, 2513, 2692, 2334, 2606, 2874];
  let current = 0;
  function show(index) {
    current = (index + buttons.length) % buttons.length;
    const title = buttons[current].textContent.slice(3);
    const url = '../assets/air-arabia/' + (current + 1) + '.webp';
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
    document.getElementById('number').textContent = '0' + (current + 1) + ' / 07';
    document.getElementById('name').textContent = title;
    copy.textContent = descriptions[current];
    document.getElementById('full').href = url;
    design.alt = title + ' full homepage concept';
    design.height = heights[current];
    design.src = url;
    frame.scrollTop = 0;
  }
  buttons.forEach((b, i) => {
    b.onclick = () => show(i);
    b.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      show(i + (event.key === 'ArrowRight' ? 1 : -1));
      buttons[current].focus();
    });
  });
  document.getElementById('prev').onclick = () => show(current - 1);
  document.getElementById('next').onclick = () => show(current + 1);
})();