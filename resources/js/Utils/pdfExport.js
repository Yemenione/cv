import { saveAs } from 'file-saver';

export const generatePdfFromHtml = async (elementId, filename) => {
    const element = document.getElementById(elementId);
    if (!element) {
        console.error('Element not found:', elementId);
        throw new Error('Container element not found');
    }

    // Capture styles (inline and linked)
    let styleRules = '';
    try {
        styleRules = Array.from(document.styleSheets)
            .map(styleSheet => {
                try {
                    // This can throw SecurityError on cross-origin stylesheets
                    const rules = styleSheet.cssRules || styleSheet.rules;
                    if (!rules) return '';
                    return Array.from(rules).map(rule => rule.cssText).join('\n');
                } catch (e) {
                    // Silently ignore cross-origin errors (e.g., Google Fonts)
                    return '';
                }
            })
            .join('\n');
    } catch (err) {
        console.warn('Error capturing stylesheets:', err);
    }

    // Capture direction
    const direction = element.getAttribute('dir') || 'ltr';

    // Capture existing head tags (like Tailwind injections or Google Fonts)
    const headContent = document.head.innerHTML;

    // Build standalone HTML
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="en" dir="${direction}">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            ${headContent}
            <style>
                @page {
                    size: A4;
                    margin: 0;
                }
                @media print {
                    body {
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                }
                body {
                    margin: 0;
                    padding: 0;
                    background: white;
                    width: 100%;
                    height: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    -webkit-print-color-adjust: exact !important;
                    print-color-adjust: exact !important;
                }
                /* Extracted CSS Rules */
                ${styleRules}
                
                /* Ensure container takes up slightly less than standard A4 width for guaranteed centering */
                #${elementId} {
                    transform: none !important;
                    box-shadow: none !important;
                    margin: 0 auto !important;
                    width: 190mm !important;
                    min-height: 297mm !important;
                    box-sizing: border-box !important;
                    background-color: white;
                    overflow: hidden !important;
                    direction: ${direction} !important;
                    unicode-bidi: bidi-override !important;
                }
                
                /* Wrapper to guarantee center alignment on the PDF canvas */
                .pdf-print-wrapper {
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    width: 100%;
                    min-height: 100vh;
                    background-color: white;
                    direction: ${direction} !important;
                }
            </style>
        </head>
        <body>
            <div class="pdf-print-wrapper">
                ${element.outerHTML}
            </div>
        </body>
        </html>
    `;

    // Construct API URL dynamically
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
    const apiUrl = `${baseUrl}/api/export/pdf`;

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                html: htmlContent,
                filename: filename
            })
        });

        if (!response.ok) {
            throw new Error(`Server responded with ${response.status}`);
        }

        const blob = await response.blob();
        saveAs(blob, filename || 'Document.pdf');
    } catch (error) {
        console.error('PDF export error:', error);
        throw error;
    }
};
