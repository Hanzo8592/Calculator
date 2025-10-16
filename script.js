const display = document.getElementById('display');
const buttons = Array.from(document.getElementsByTagName('button'));

let currentInput = '';

buttons.map(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.value;

        if (value === 'C') {
            currentInput = '';
            display.value = '';
            return;
        }

        if (value === '=') {
            try {
                display.value = eval(currentInput);
                currentInput = display.value;
            } catch {
                display.value = 'Error';
                currentInput = '';
            }
            return;
        }

        currentInput += value;
        display.value = currentInput;
    });
});
