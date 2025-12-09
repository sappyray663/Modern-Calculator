class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.displayHistory = document.getElementById('display-history');
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
        this.waitingForNewInput = false;
        this.init();
    }

    init() {
        // Add event listeners to buttons
        document.querySelectorAll('.btn, .func-btn').forEach(button => {
            button.addEventListener('click', () => this.handleButtonClick(button));
        });

        // Add keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboardInput(e));

        // Update display
        this.updateDisplay();
    }

    handleButtonClick(button) {
        const action = button.getAttribute('data-action');
        const number = button.getAttribute('data-number');
        
        if (number !== null) {
            this.inputNumber(number);
        } else if (action) {
            this.handleAction(action);
        }
    }

    handleKeyboardInput(e) {
        e.preventDefault();
        
        // Number keys
        if (e.key >= '0' && e.key <= '9') {
            this.inputNumber(e.key);
        }
        
        // Decimal point
        else if (e.key === '.') {
            this.inputDecimal();
        }
        
        // Operations
        else if (['+', '-', '*', '/'].includes(e.key)) {
            this.handleAction(e.key === '*' ? '*' : e.key === '/' ? '/' : e.key);
        }
        
        // Equals or Enter
        else if (e.key === '=' || e.key === 'Enter') {
            this.handleAction('equals');
        }
        
        // Backspace
        else if (e.key === 'Backspace') {
            this.handleAction('backspace');
        }
        
        // Escape (clear all)
        else if (e.key === 'Escape') {
            this.handleAction('clear-all');
        }
        
        // Percentage
        else if (e.key === '%') {
            this.handleAction('percentage');
        }
    }

    inputNumber(num) {
        if (this.waitingForNewInput) {
            this.currentInput = num;
            this.waitingForNewInput = false;
        } else {
            this.currentInput = this.currentInput === '0' ? num : this.currentInput + num;
        }
        this.updateDisplay();
    }

    inputDecimal() {
        if (this.waitingForNewInput) {
            this.currentInput = '0.';
            this.waitingForNewInput = false;
        } else if (!this.currentInput.includes('.')) {
            this.currentInput += '.';
        }
        this.updateDisplay();
    }

    handleAction(action) {
        switch (action) {
            case 'clear-all':
                this.clearAll();
                break;
            case 'clear':
                this.clear();
                break;
            case 'backspace':
                this.backspace();
                break;
            case 'equals':
                this.calculate();
                break;
            case '+':
            case '-':
            case '*':
            case '/':
                this.setOperation(action);
                break;
            case 'percentage':
                this.percentage();
                break;
            case 'square':
                this.square();
                break;
            case 'sqrt':
                this.sqrt();
                break;
            case 'toggle-sign':
                this.toggleSign();
                break;
            case 'decimal':
                this.inputDecimal();
                break;
        }
        this.updateDisplay();
    }

    clearAll() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operation = null;
        this.waitingForNewInput = false;
    }

    clear() {
        this.currentInput = '0';
    }

    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
    }

    setOperation(op) {
        if (this.operation !== null && !this.waitingForNewInput) {
            this.calculate();
        }
        this.operation = op;
        this.previousInput = this.currentInput;
        this.waitingForNewInput = true;
    }

    calculate() {
        if (this.operation === null || this.waitingForNewInput) {
            return;
        }

        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        let result;

        switch (this.operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    result = 'Error: Division by zero';
                } else {
                    result = prev / current;
                }
                break;
            default:
                return;
        }

        // Format result to avoid floating point precision issues
        if (typeof result === 'number') {
            result = Math.round(result * 100000000) / 100000000;
        }

        // Update history display
        this.displayHistory.textContent = `${this.previousInput} ${this.operation} ${this.currentInput} =`;
        
        this.currentInput = result.toString();
        this.operation = null;
        this.previousInput = '';
        this.waitingForNewInput = true;
    }

    percentage() {
        const current = parseFloat(this.currentInput);
        this.currentInput = (current / 100).toString();
    }

    square() {
        const current = parseFloat(this.currentInput);
        this.displayHistory.textContent = `sqr(${this.currentInput}) =`;
        this.currentInput = (current * current).toString();
        this.waitingForNewInput = true;
    }

    sqrt() {
        const current = parseFloat(this.currentInput);
        if (current < 0) {
            this.currentInput = 'Error: Invalid input';
        } else {
            this.displayHistory.textContent = `√(${this.currentInput}) =`;
            this.currentInput = Math.sqrt(current).toString();
        }
        this.waitingForNewInput = true;
    }

    toggleSign() {
        const current = parseFloat(this.currentInput);
        this.currentInput = (-current).toString();
    }

    updateDisplay() {
        // Update main display
        this.display.value = this.currentInput;
        
        // Update history display if there's an operation pending
        if (this.operation && this.previousInput) {
            this.displayHistory.textContent = `${this.previousInput} ${this.operation}`;
        } else if (!this.displayHistory.textContent.includes('=')) {
            this.displayHistory.textContent = '';
        }
        
        // Add animation effect
        this.display.style.transform = 'scale(1.05)';
        setTimeout(() => {
            this.display.style.transform = 'scale(1)';
        }, 100);
    }
}

// Initialize calculator when page loads
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
    
    // Add click sound effect (optional)
    const buttons = document.querySelectorAll('.btn, .func-btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            // Create a subtle click effect
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        });
    });
    
    // Instructions toggle (optional enhancement)
    const instructions = document.querySelector('.instructions');
    instructions.addEventListener('click', () => {
        instructions.style.opacity = instructions.style.opacity === '0.7' ? '1' : '0.7';
    });
});