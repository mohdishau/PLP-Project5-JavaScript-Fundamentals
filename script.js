/**
 * PLP Week 5 Project | JavaScript Fundamentals
 * Comprehensive demonstration of variables, functions, loops, and DOM manipulation
 * Author: Mohammed
 
 */

// ========================================
// PART 1: JAVASCRIPT BASICS
// Variables, data types, operators, and conditionals
// ========================================

// Global variables to store application state
let userDatabase = [];
let currentTheme = 'light';
let todoList = [];
let counterValue = 0;

/**
 * Initialize the application when DOM is fully loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 JavaScript Fundamentals Demo Initialized');
    
    // Initialize all event listeners
    initializeEventListeners();
    
    // Set initial theme
    updateThemeDisplay();
    
    // Log initial state
    console.log('Initial application state:', {
        userDatabase: userDatabase.length,
        currentTheme,
        todoItems: todoList.length,
        counterValue
    });
});

/**
 * PART 1: User Information Processing
 * Demonstrates variables, data types, conditionals, and operators
 */
function processUserInformation() {
    // Variable declarations and input capture
    const nameInput = document.getElementById('user-name');
    const ageInput = document.getElementById('user-age');
    const resultDiv = document.getElementById('user-info-result');
    
    // Get values and perform type checking
    const userName = nameInput.value.trim();
    const userAge = parseInt(ageInput.value);
    
    // Input validation using conditionals
    if (!userName) {
        displayResult(resultDiv, 'Please enter a valid name!', 'error');
        return;
    }
    
    if (isNaN(userAge) || userAge < 1 || userAge > 120) {
        displayResult(resultDiv, 'Please enter a valid age (1-120)!', 'error');
        return;
    }
    
    // Complex conditional logic
    let category, message, canVote, isMinor;
    
    if (userAge < 13) {
        category = 'Child';
        message = 'Enjoy your childhood! 🧒';
        canVote = false;
        isMinor = true;
    } else if (userAge < 18) {
        category = 'Teenager';
        message = 'The adventure of youth! 🌟';
        canVote = false;
        isMinor = true;
    } else if (userAge < 65) {
        category = 'Adult';
        message = 'Making your mark in the world! 💪';
        canVote = true;
        isMinor = false;
    } else {
        category = 'Senior';
        message = 'Wisdom and experience! 🌻';
        canVote = true;
        isMinor = false;
    }
    
    // Create user object (demonstrating object data type)
    const userInfo = {
        name: userName,
        age: userAge,
        category,
        canVote,
        isMinor,
        timestamp: new Date().toLocaleString(),
        id: userDatabase.length + 1
    };
    
    // Add to database array
    userDatabase.push(userInfo);
    
    // Generate result using string concatenation and template literals
    const result = `
🎉 User Information Processed Successfully!

👤 Name: ${userInfo.name}
🎂 Age: ${userInfo.age} years old
📊 Category: ${userInfo.category}
🗳️ Voting Status: ${userInfo.canVote ? 'Eligible to vote' : 'Not eligible to vote'}
👶 Minor Status: ${userInfo.isMinor ? 'Minor' : 'Adult'}
🕐 Processed: ${userInfo.timestamp}
🆔 User ID: ${userInfo.id}

${message}

📈 Total users in database: ${userDatabase.length}
    `.trim();
    
    displayResult(resultDiv, result, 'success');
    
    // Clear inputs
    nameInput.value = '';
    ageInput.value = '';
    
    console.log('New user added:', userInfo);
}

// ========================================
// PART 2: JAVASCRIPT FUNCTIONS
// Reusable blocks of logic (custom functions)
// ========================================

/**
 * Function 1: Mathematical Calculator
 * Demonstrates function parameters, return values, and error handling
 */
function performCalculation(num1, num2, operation) {
    // Input validation
    if (typeof num1 !== 'number' || typeof num2 !== 'number') {
        return { error: 'Please provide valid numbers!' };
    }
    
    if (isNaN(num1) || isNaN(num2)) {
        return { error: 'Invalid numbers provided!' };
    }
    
    let result;
    
    // Switch statement for operations
    switch (operation) {
        case 'add':
            result = num1 + num2;
            break;
        case 'subtract':
            result = num1 - num2;
            break;
        case 'multiply':
            result = num1 * num2;
            break;
        case 'divide':
            if (num2 === 0) {
                return { error: 'Division by zero is not allowed!' };
            }
            result = num1 / num2;
            break;
        default:
            return { error: 'Invalid operation!' };
    }
    
    return {
        success: true,
        result: result,
        operation: operation,
        operands: [num1, num2],
        formatted: `${num1} ${getOperatorSymbol(operation)} ${num2} = ${result}`
    };
}

/**
 * Helper function to get operator symbols
 */
function getOperatorSymbol(operation) {
    const symbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '×',
        'divide': '÷'
    };
    return symbols[operation] || '?';
}

/**
 * Function 2: Text Formatter
 * Demonstrates string manipulation and multiple function variations
 */
function formatText(text, formatType) {
    if (typeof text !== 'string' || !text.trim()) {
        return { error: 'Please provide valid text!' };
    }
    
    let result;
    
    switch (formatType) {
        case 'uppercase':
            result = text.toUpperCase();
            break;
        case 'lowercase':
            result = text.toLowerCase();
            break;
        case 'capitalize':
            result = text.split(' ')
                         .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                         .join(' ');
            break;
        case 'reverse':
            result = text.split('').reverse().join('');
            break;
        default:
            return { error: 'Invalid format type!' };
    }
    
    return {
        success: true,
        original: text,
        formatted: result,
        formatType: formatType,
        length: result.length
    };
}

/**
 * Calculator button handler
 */
function handleCalculation() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operation = document.getElementById('operation').value;
    const resultDiv = document.getElementById('calc-result');
    
    const calculation = performCalculation(num1, num2, operation);
    
    if (calculation.error) {
        displayResult(resultDiv, calculation.error, 'error');
    } else {
        const message = `
✅ Calculation Complete!

${calculation.formatted}

📊 Details:
- Operation: ${calculation.operation}
- Result: ${calculation.result}
- Operands: [${calculation.operands.join(', ')}]
        `.trim();
        displayResult(resultDiv, message, 'success');
    }
}

/**
 * Text formatting handlers
 */
function handleTextFormatting(formatType) {
    const textInput = document.getElementById('text-input');
    const resultDiv = document.getElementById('text-result');
    
    const formatted = formatText(textInput.value, formatType);
    
    if (formatted.error) {
        displayResult(resultDiv, formatted.error, 'error');
    } else {
        const message = `
🎨 Text Formatted Successfully!

Original: "${formatted.original}"
Formatted (${formatted.formatType}): "${formatted.formatted}"
Length: ${formatted.length} characters
        `.trim();
        displayResult(resultDiv, message, 'success');
    }
}

// ========================================
// PART 3: JAVASCRIPT LOOPS
// For, while, forEach loops for repetition and iteration
// ========================================

/**
 * Loop Example 1: Pattern Generator using nested for loops
 */
function generateNumberPattern(size) {
    if (size < 1 || size > 10) {
        return { error: 'Pattern size must be between 1 and 10!' };
    }
    
    let pattern = '';
    
    // Nested for loops to create a number pyramid
    for (let i = 1; i <= size; i++) {
        // Add spaces for alignment
        for (let j = 0; j < size - i; j++) {
            pattern += '  ';
        }
        
        // Add numbers
        for (let k = 1; k <= i; k++) {
            pattern += k + ' ';
        }
        
        // Add reverse numbers
        for (let l = i - 1; l >= 1; l--) {
            pattern += l + ' ';
        }
        
        pattern += '\n';
    }
    
    return {
        success: true,
        pattern: pattern,
        size: size,
        lines: size
    };
}

/**
 * Pattern generator handler
 */
function handlePatternGeneration() {
    const sizeInput = document.getElementById('pattern-size');
    const resultDiv = document.getElementById('pattern-result');
    
    const size = parseInt(sizeInput.value);
    const patternResult = generateNumberPattern(size);
    
    if (patternResult.error) {
        displayResult(resultDiv, patternResult.error, 'error');
    } else {
        const message = `
🔢 Number Pattern Generated!

Pattern (Size: ${patternResult.size}):

${patternResult.pattern}

📊 Pattern contains ${patternResult.lines} lines
        `;
        displayResult(resultDiv, message, 'success');
    }
}

/**
 * Loop Example 2: Todo List with Array Iteration
 * Demonstrates forEach, map, filter loops
 */
function addTodoItem(taskText) {
    if (!taskText || !taskText.trim()) {
        return { error: 'Please enter a valid task!' };
    }
    
    const newTodo = {
        id: Date.now(),
        text: taskText.trim(),
        completed: false,
        createdAt: new Date().toLocaleString()
    };
    
    todoList.push(newTodo);
    return { success: true, todo: newTodo };
}

/**
 * Render todo list using forEach loop
 */
function renderTodoList() {
    const todoListElement = document.getElementById('todo-list');
    const totalTasksElement = document.getElementById('total-tasks');
    const completedTasksElement = document.getElementById('completed-tasks');
    
    // Clear existing list
    todoListElement.innerHTML = '';
    
    // Use forEach loop to render each todo item
    todoList.forEach((todo, index) => {
        const listItem = document.createElement('li');
        listItem.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        listItem.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} 
                   onchange="toggleTodoItem(${todo.id})">
            <span class="todo-text">${todo.text}</span>
            <button class="todo-delete" onclick="deleteTodoItem(${todo.id})">Delete</button>
        `;
        
        todoListElement.appendChild(listItem);
    });
    
    // Update statistics using filter and reduce
    const completedCount = todoList.filter(todo => todo.completed).length;
    totalTasksElement.textContent = todoList.length;
    completedTasksElement.textContent = completedCount;
}

/**
 * Toggle todo item completion
 */
function toggleTodoItem(todoId) {
    // Use find method to locate the todo
    const todo = todoList.find(item => item.id === todoId);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodoList();
        console.log(`Todo ${todoId} toggled:`, todo.completed);
    }
}

/**
 * Delete todo item using filter loop
 */
function deleteTodoItem(todoId) {
    // Use filter to remove the item
    todoList = todoList.filter(todo => todo.id !== todoId);
    renderTodoList();
    console.log(`Todo ${todoId} deleted. Remaining items:`, todoList.length);
}

/**
 * Add todo handler
 */
function handleAddTodo() {
    const todoInput = document.getElementById('todo-input');
    const result = addTodoItem(todoInput.value);
    
    if (result.success) {
        todoInput.value = '';
        renderTodoList();
        console.log('New todo added:', result.todo);
    } else {
        alert(result.error);
    }
}

// ========================================
// PART 4: DOM MANIPULATION
// Selecting elements, event handling, dynamic updates
// ========================================

/**
 * DOM Interaction 1: Theme Switcher
 * Demonstrates class manipulation and style changes
 */
function toggleTheme() {
    const body = document.body;
    const themeButton = document.getElementById('theme-toggle');
    const currentThemeSpan = document.getElementById('current-theme');
    
    // Toggle theme class on body
    if (currentTheme === 'light') {
        body.classList.add('dark-theme');
        currentTheme = 'dark';
        themeButton.textContent = 'Switch to Light Theme';
    } else {
        body.classList.remove('dark-theme');
        currentTheme = 'light';
        themeButton.textContent = 'Switch to Dark Theme';
    }
    
    // Update theme display
    updateThemeDisplay();
    
    console.log(`Theme switched to: ${currentTheme}`);
    
    // Store theme preference (simulated - normally would use localStorage)
    console.log('Theme preference saved:', currentTheme);
}

/**
 * Update theme display helper
 */
function updateThemeDisplay() {
    const currentThemeSpan = document.getElementById('current-theme');
    if (currentThemeSpan) {
        currentThemeSpan.textContent = currentTheme.charAt(0).toUpperCase() + currentTheme.slice(1);
    }
}

/**
 * DOM Interaction 2: Dynamic Content Creator
 * Demonstrates createElement, appendChild, and element manipulation
 */
function createDynamicElement() {
    const contentInput = document.getElementById('content-input');
    const elementType = document.getElementById('element-type').value;
    const dynamicArea = document.getElementById('dynamic-content');
    
    const content = contentInput.value.trim();
    
    if (!content) {
        alert('Please enter some content!');
        return;
    }
    
    // Create new element dynamically
    const newElement = document.createElement(elementType);
    newElement.textContent = content;
    
    // Add timestamp and styling
    const timestamp = new Date().toLocaleTimeString();
    newElement.title = `Created at ${timestamp}`;
    
    // Add animation class
    newElement.style.opacity = '0';
    newElement.style.transform = 'translateY(-10px)';
    newElement.style.transition = 'all 0.3s ease';
    
    // Append to dynamic area
    dynamicArea.appendChild(newElement);
    
    // Trigger animation
    setTimeout(() => {
        newElement.style.opacity = '1';
        newElement.style.transform = 'translateY(0)';
    }, 10);
    
    // Clear input
    contentInput.value = '';
    
    console.log(`Created ${elementType} element with content: "${content}"`);
}

/**
 * Clear dynamic content
 */
function clearDynamicContent() {
    const dynamicArea = document.getElementById('dynamic-content');
    
    // Add fade-out animation to all children
    const children = Array.from(dynamicArea.children);
    
    if (children.length === 0) {
        alert('No content to clear!');
        return;
    }
    
    // Animate removal using for...of loop
    for (const child of children) {
        child.style.opacity = '0';
        child.style.transform = 'translateY(-10px)';
    }
    
    // Remove elements after animation
    setTimeout(() => {
        dynamicArea.innerHTML = '';
        console.log('Dynamic content cleared');
    }, 300);
}

/**
 * DOM Interaction 3: Interactive Counter
 * Demonstrates event handling and real-time updates
 */
function updateCounter(newValue) {
    counterValue = newValue;
    const counterDisplay = document.getElementById('counter-value');
    
    // Add animation effect
    counterDisplay.style.transform = 'scale(1.2)';
    counterDisplay.style.color = '#e74c3c';
    
    // Update value
    counterDisplay.textContent = counterValue;
    
    // Reset animation
    setTimeout(() => {
        counterDisplay.style.transform = 'scale(1)';
        counterDisplay.style.color = 'var(--primary-color)';
    }, 200);
    
    console.log('Counter updated to:', counterValue);
}

/**
 * Counter manipulation functions
 */
function increaseCounter() {
    updateCounter(counterValue + 1);
}

function decreaseCounter() {
    updateCounter(counterValue - 1);
}

function resetCounter() {
    updateCounter(0);
}

function randomizeCounter() {
    const randomValue = Math.floor(Math.random() * 100) + 1;
    updateCounter(randomValue);
}

/**
 * Utility function for displaying results
 */
function displayResult(element, message, type = 'success') {
    element.textContent = message;
    element.className = `result ${type}`;
    
    // Add entrance animation
    element.style.opacity = '0';
    element.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    }, 10);
}

/**
 * Initialize all event listeners
 * Demonstrates multiple DOM event handling methods
 */
function initializeEventListeners() {
    // Part 1: Basics
    const processInfoBtn = document.getElementById('process-info');
    if (processInfoBtn) {
        processInfoBtn.addEventListener('click', processUserInformation);
    }
    
    // Part 2: Functions - Calculator
    const calculateBtn = document.getElementById('calculate');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', handleCalculation);
    }
    
    // Part 2: Functions - Text Formatter
    const textButtons = [
        { id: 'uppercase-btn', type: 'uppercase' },
        { id: 'lowercase-btn', type: 'lowercase' },
        { id: 'capitalize-btn', type: 'capitalize' },
        { id: 'reverse-btn', type: 'reverse' }
    ];
    
    // Use forEach loop to add event listeners
    textButtons.forEach(button => {
        const element = document.getElementById(button.id);
        if (element) {
            element.addEventListener('click', () => handleTextFormatting(button.type));
        }
    });
    
    // Part 3: Loops - Pattern Generator
    const patternBtn = document.getElementById('generate-pattern');
    if (patternBtn) {
        patternBtn.addEventListener('click', handlePatternGeneration);
    }
    
    // Part 3: Loops - Todo List
    const addTodoBtn = document.getElementById('add-todo');
    if (addTodoBtn) {
        addTodoBtn.addEventListener('click', handleAddTodo);
    }
    
    // Allow Enter key for todo input
    const todoInput = document.getElementById('todo-input');
    if (todoInput) {
        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleAddTodo();
            }
        });
    }
    
    // Part 4: DOM - Theme Switcher
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Part 4: DOM - Dynamic Content
    const createElementBtn = document.getElementById('create-element');
    if (createElementBtn) {
        createElementBtn.addEventListener('click', createDynamicElement);
    }
    
    const clearContentBtn = document.getElementById('clear-content');
    if (clearContentBtn) {
        clearContentBtn.addEventListener('click', clearDynamicContent);
    }
    
    // Allow Enter key for content creation
    const contentInput = document.getElementById('content-input');
    if (contentInput) {
        contentInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                createDynamicElement();
            }
        });
    }
    
    // Part 4: DOM - Counter
    const counterButtons = [
        { id: 'increase-btn', handler: increaseCounter },
        { id: 'decrease-btn', handler: decreaseCounter },
        { id: 'reset-counter', handler: resetCounter },
        { id: 'random-counter', handler: randomizeCounter }
    ];
    
    // Use for...of loop to add counter event listeners
    for (const button of counterButtons) {
        const element = document.getElementById(button.id);
        if (element) {
            element.addEventListener('click', button.handler);
        }
    }
    
    console.log('✅ All event listeners initialized successfully');
}

// ========================================
// ADDITIONAL UTILITY FUNCTIONS
// Helper functions demonstrating various JavaScript concepts
// ========================================

/**
 * Demo function showing various loop types
 */
function demonstrateLoops() {
    console.log('🔄 Loop Demonstrations:');
    
    // For loop
    console.log('\n1. For Loop (1-5):');
    for (let i = 1; i <= 5; i++) {
        console.log(`  Iteration ${i}`);
    }
    
    // While loop
    console.log('\n2. While Loop (countdown from 5):');
    let countdown = 5;
    while (countdown > 0) {
        console.log(`  Countdown: ${countdown}`);
        countdown--;
    }
    
    // For...of loop
    console.log('\n3. For...of Loop (array iteration):');
    const colors = ['red', 'green', 'blue', 'yellow'];
    for (const color of colors) {
        console.log(`  Color: ${color}`);
    }
    
    // forEach loop
    console.log('\n4. ForEach Loop (with index):');
    colors.forEach((color, index) => {
        console.log(`  ${index + 1}. ${color}`);
    });
    
    // For...in loop
    console.log('\n5. For...in Loop (object properties):');
    const person = { name: 'John', age: 30, city: 'New York' };
    for (const key in person) {
        console.log(`  ${key}: ${person[key]}`);
    }
}

/**
 * Demo function showing variable scopes and data types
 */
function demonstrateVariablesAndDataTypes() {
    console.log('📊 Variable and Data Type Demonstrations:');
    
    // Primitive data types
    const stringVar = 'Hello World';
    const numberVar = 42;
    const booleanVar = true;
    const nullVar = null;
    const undefinedVar = undefined;
    const symbolVar = Symbol('unique');
    const bigIntVar = BigInt(9007199254740991);
    
    console.log('\nPrimitive Types:');
    console.log('String:', stringVar, typeof stringVar);
    console.log('Number:', numberVar, typeof numberVar);
    console.log('Boolean:', booleanVar, typeof booleanVar);
    console.log('Null:', nullVar, typeof nullVar);
    console.log('Undefined:', undefinedVar, typeof undefinedVar);
    console.log('Symbol:', symbolVar, typeof symbolVar);
    console.log('BigInt:', bigIntVar, typeof bigIntVar);
    
    // Reference data types
    const arrayVar = [1, 2, 3, 'four', true];
    const objectVar = { name: 'Test', value: 123 };
    const functionVar = function() { return 'Hello from function'; };
    
    console.log('\nReference Types:');
    console.log('Array:', arrayVar, typeof arrayVar);
    console.log('Object:', objectVar, typeof objectVar);
    console.log('Function:', functionVar, typeof functionVar);
}

/**
 * Run demonstrations (uncomment to see in console)
 */
// setTimeout(() => {
//     demonstrateLoops();
//     demonstrateVariablesAndDataTypes();
// }, 1000);

/**
 * Error handling example
 */
function handleErrors() {
    try {
        // Simulate potential error
        const data = JSON.parse('invalid json');
        return data;
    } catch (error) {
        console.error('Error caught:', error.message);
        return { error: 'Failed to process data' };
    } finally {
        console.log('Error handling completed');
    }
}

// Export functions for potential module use (if needed)
// Uncomment if using ES6 modules
/*
export {
    processUserInformation,
    performCalculation,
    formatText,
    generateNumberPattern,
    addTodoItem,
    toggleTheme,
    createDynamicElement,
    updateCounter
};
*/

console.log('📜 JavaScript Fundamentals script loaded successfully!');