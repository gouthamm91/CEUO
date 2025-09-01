document.addEventListener('DOMContentLoaded', function() {
    const copyButton = document.getElementById('copy-button');
    const codeBlock = document.getElementById('ceuo-code');

    copyButton.addEventListener('click', function() {
        // Get the text content of the code block
        const codeText = codeBlock.innerText;

        // Use the modern clipboard API
        navigator.clipboard.writeText(codeText)
            .then(() => {
                // Change button text temporarily to indicate success
                copyButton.textContent = 'Copied!';
                setTimeout(() => {
                    copyButton.textContent = 'Copy Code';
                }, 2000); // Revert back after 2 seconds
            })
            .catch(err => {
                console.error('Failed to copy text: ', err);
            });
    });
});