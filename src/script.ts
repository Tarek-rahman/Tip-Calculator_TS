const tipFunction = document.getElementById('tipFunction') as HTMLButtonElement;
tipFunction.addEventListener('click', () => {
  const billInput = document.getElementById('billInput') as HTMLInputElement;
  const tipInput = document.getElementById('tipInput') as HTMLInputElement;
  const result = document.getElementById('result') as HTMLDivElement;
  if (billInput.value == '' || tipInput.value == '') {
    result.textContent = 'Please Enter the Valid Number.';
    return;
  }
  const tipAmount = (+billInput.value * +tipInput.value) / 100;
  const allAmount = +billInput.value + tipAmount;
  result.innerHTML = `<p>Tip Amount: $${tipAmount.toFixed(2)}</p> <p>Total Amount: $${allAmount.toFixed(2)}</p>`;
});
