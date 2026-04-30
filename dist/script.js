const tipFunction = document.getElementById('tipFunction');
tipFunction.addEventListener('click', () => {
    const billInput = document.getElementById('billInput');
    const tipInput = document.getElementById('tipInput');
    const result = document.getElementById('result');
    if (billInput.value == '' || tipInput.value == '') {
        result.textContent = 'Please Enter the Valid Number.';
        return;
    }
    const tipAmount = (+billInput.value * +tipInput.value) / 100;
    const allAmount = +billInput.value + tipAmount;
    result.innerHTML = `<p>Tip Amount: $${tipAmount.toFixed(2)}</p> <p>Total Amount: $${allAmount.toFixed(2)}</p>`;
});
export {};
//# sourceMappingURL=script.js.map