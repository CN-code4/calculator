const inputElement = document.querySelector('.input');
const outputElement = document.querySelector('.output');
const keys = document.querySelectorAll('.key');

// Converts UI symbols to JS operators
function sanitizeInput(expr) {
    return expr
        .replace(/÷/g, '/')
        .replace(/×/g, '*')
        .replace(/−/g, '-')
        .replace(/%/g, '/100');
}

keys.forEach(key => {
    key.addEventListener('click', () => {
        const keyContent = key.textContent;
        const keyAction = key.dataset.action;

        if (keyAction === 'number') {
            inputElement.textContent += keyContent;
            console.log(`Number added: ${keyContent}`);

        } else if (keyAction === 'operator') {
            inputElement.textContent += ` ${keyContent} `;
            console.log(`Operator added: ${keyContent}`);

        } else if (keyAction === 'clear') {
            inputElement.textContent = '';
            outputElement.textContent = '';
            console.log('Input cleared');

        } else if (keyAction === 'delete') {
            inputElement.textContent = inputElement.textContent.slice(0, -1);
            console.log(`Input after delete: ${inputElement.textContent}`);

        } else if (keyAction === 'percent') {
            const currentValue = parseFloat(inputElement.textContent);
            if (!isNaN(currentValue)) {
                const percentValue = currentValue / 100;
                inputElement.textContent = percentValue.toString();
            }
            console.log(`Percent calculated: ${inputElement.textContent}`);

        } else if (keyAction === 'decimal') {
            const parts = inputElement.textContent.split(/[\s\+\−\×\÷]/);
            const lastPart = parts[parts.length - 1];
            if (!lastPart.includes('.')) {
                inputElement.textContent += '.';
            }
            console.log(`Decimal added: ${inputElement.textContent}`);

        } else if (keyAction === 'bracket') {
            const currentInput = inputElement.textContent;
            const openBrackets = (currentInput.match(/\(/g) || []).length;
            const closeBrackets = (currentInput.match(/\)/g) || []).length;
            inputElement.textContent += (openBrackets > closeBrackets) ? ')' : '(';//chooses correct bracket automatically
            console.log(`Bracket added: ${inputElement.textContent}`);

        } else if (keyAction === 'calculate') {
            try {
                const sanitized = sanitizeInput(inputElement.textContent);
                const result = eval(sanitized);
                outputElement.textContent = Number(result.toFixed(10)).toString();
            } catch (error) {
                outputElement.textContent = 'Error';
            }
            console.log(`Input: ${inputElement.textContent}, Output: ${outputElement.textContent}`);
        }

    });
});
