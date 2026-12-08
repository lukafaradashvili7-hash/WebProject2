import { increaseBounty } from './increaseBounty.js';
import { pirates } from '../data/dataBasePirates.js';

export function initializePirateDropdown(): void {
  const pirateOptionPool = document.querySelector('.pirateOptionPool');
  const displayedPirate = document.getElementById('displayedPirate');
  if (pirateOptionPool && displayedPirate) {
    let currentPirate: string = '';
    Object.entries(pirates).forEach(([key, pirate]) => {
      const option = document.createElement('div');
      option.classList.add('pirateOption');
      option.innerHTML = `<img src="${pirate.img}"> <span>${pirate.name}`;

      option.addEventListener('click', () => {
        currentPirate = key;
        const image = displayedPirate.querySelector('img');
        const span = displayedPirate.querySelector('span');
        if (image && span) {
          image.src = pirate.img;
          span.textContent = pirate.name;
        }
        pirateOptionPool.classList.add('hidden');
      });

      pirateOptionPool.appendChild(option);
    });
    displayedPirate.addEventListener('click', () => {
      pirateOptionPool.classList.toggle('hidden');
    });

    document.getElementById('increaseBounty')?.addEventListener('click', () => {
      const amount = Number(
        (document.getElementById('bountysize') as HTMLInputElement)?.value ?? 0
      );
      if (currentPirate == '') {
        console.error('Invalid data');
        return;
      }
      increaseBounty(currentPirate as keyof typeof pirates, amount);
    });
  }
}
