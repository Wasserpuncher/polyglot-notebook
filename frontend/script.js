
document.addEventListener('DOMContentLoaded', () => {
    const codeEditor = document.getElementById('code-editor');
    const runButton = document.getElementById('run-button');
    const outputElement = document.getElementById('output');

    runButton.addEventListener('click', async () => {
        const code = codeEditor.value;
        outputElement.textContent = 'Executing...';

        try {
            const response = await fetch('http://127.0.0.1:8000/api/execute', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ code }),
            });

            if (!response.ok) {
                const error = await response.text();
                throw new Error(`Backend error: ${error}`);
            }

            const result = await response.json();

            // Clear previous output
            outputElement.innerHTML = '';

            if (result.error) {
                throw new Error(result.stderr || result.error);
            }

            // Display Python's raw stdout
            if (result.python_output) {
                const pythonOutputTitle = document.createElement('strong');
                pythonOutputTitle.textContent = 'Python stdout:';
                outputElement.appendChild(pythonOutputTitle);
                
                const pythonOutputContent = document.createElement('div');
                pythonOutputContent.textContent = result.python_output;
                outputElement.appendChild(pythonOutputContent);
                outputElement.appendChild(document.createElement('hr'));
            }

            // Execute JavaScript code from the backend
            if (result.javascript_code) {
                try {
                    // A log function that appends to the output element
                    const customLog = (...args) => {
                        const logOutput = args.map(arg => {
                            if (typeof arg === 'object' && arg !== null) {
                                return JSON.stringify(arg, null, 2);
                            }
                            return String(arg);
                        }).join(' ');
                        
                        const logEntry = document.createElement('div');
                        logEntry.textContent = logEntry.textContent + logOutput;
                        outputElement.appendChild(logEntry);
                    };
                    
                    // The 'input' variable holds the data from Python
                    const jsExecutor = new Function('input', 'log', result.javascript_code);
                    jsExecutor(result.python_data, customLog);
                } catch (jsError) {
                    throw new Error(`JavaScript execution error: ${jsError.message}`);
                }
            }

        } catch (error) {
            outputElement.textContent = `Error: ${error.message}`;
            console.error(error);
        }
    });
});
