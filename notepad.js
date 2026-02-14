// notepad.js

export const notepadAppDefinition = {
    title: "Untitled - Notepad",
    icon: "./notepad-0.png",
    defaultWidth: 500,
    defaultHeight: 400,
    content: () => `
        <div id="notepad-app" style="display: flex; flex-direction: column; height: 100%; font-size:11px; background: #c0c0c0;">
            <div class="notepad-menu-bar" style="padding: 2px 3px; border-bottom: 1px solid #808080; background: #c0c0c0; display:flex; flex-shrink:0; position:relative;">
                <div class="notepad-menu-item" data-action="file"><u>F</u>ile</div>
                <div class="notepad-menu-item disabled" data-action="edit" style="margin-left:8px;"><u>E</u>dit</div>
                <div class="notepad-menu-item disabled" data-action="search" style="margin-left:8px;"><u>S</u>earch</div>
                <div class="notepad-menu-item disabled" data-action="help" style="margin-left:8px;"><u>H</u>elp</div>
                <div id="notepad-file-dropdown" class="notepad-dropdown-menu" style="display:none; position:absolute; /* top is set by JS */ /* left is set by JS */ background:#c0c0c0; border:1px outset #dfdfdf; box-shadow: 1px 1px 3px rgba(0,0,0,0.4); z-index:10; padding:1px;">
                    <div class="notepad-dropdown-item" data-action="new"><u>N</u>ew</div>
                    <div class="notepad-dropdown-item" data-action="open"><u>O</u>pen...</div>
                    <div class="notepad-dropdown-item" data-action="save"><u>S</u>ave</div>
                    <div class="notepad-dropdown-item" data-action="saveas">Save <u>A</u>s...</div>
                    <div class="notepad-dropdown-separator" style="height:1px; background:#808080; margin:2px 1px; border-bottom:1px solid #fff;"></div>
                    <div class="notepad-dropdown-item" data-action="print"><u>P</u>rint...</div>
                    <div class="notepad-dropdown-separator" style="height:1px; background:#808080; margin:2px 1px; border-bottom:1px solid #fff;"></div>
                    <div class="notepad-dropdown-item" data-action="exit">E<u>x</u>it</div>
                </div>
            </div>
            <textarea id="notepad-textarea" style="width: calc(100% - 2px); height: calc(100% - 25px); border: 1px inset #808080; font-family: 'Lucida Console', 'Courier New', monospace; font-size:12px; resize:none; box-sizing: border-box; padding:2px; margin:1px; background:white; outline:none;" placeholder=""></textarea>
        </div>
        <style>
            #notepad-textarea:focus { outline: none; border: 1px inset #808080; }
            .notepad-menu-item { cursor:default; padding: 0 3px; }
            .notepad-menu-item:not(.disabled):hover { background:#000080; color:white; }
            .notepad-menu-item.disabled { color: #808080; cursor:default; } /* Disabled style */
            .notepad-dropdown-menu { min-width: 120px; }
            .notepad-dropdown-item { padding: 2px 15px 2px 10px; cursor:default; white-space:nowrap; }
            .notepad-dropdown-item:hover { background:#000080; color:white; }
            /* Disabled style for dropdown items if ever needed */
            /* .notepad-dropdown-item.disabled { color: #808080; background: #c0c0c0 !important; } */
            /* .notepad-dropdown-item.disabled:hover { color: #808080; } */
            .notepad-save-overlay {
                position: absolute;
                inset: 0;
                background: rgba(0, 0, 0, 0.2);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
            }
            .notepad-save-dialog {
                width: 300px;
                background: #c0c0c0;
                border: 2px outset #dfdfdf;
                box-shadow: 2px 2px 0 #000;
                padding: 6px;
                font-size: 11px;
                color: #000;
            }
            .notepad-save-title {
                background: #000080;
                color: #fff;
                padding: 2px 4px;
                font-weight: bold;
                margin: -6px -6px 8px -6px;
            }
            .notepad-save-options {
                display: grid;
                grid-template-columns: 1fr;
                gap: 6px;
                margin-top: 6px;
            }
            .notepad-save-option {
                display: flex;
                align-items: center;
                gap: 8px;
                border: 2px outset #dfdfdf;
                background: #c0c0c0;
                padding: 6px;
                cursor: pointer;
                text-align: left;
                font-size: 11px;
                width: 100%;
            }
            .notepad-save-option img {
                width: 16px;
                height: 16px;
                image-rendering: pixelated;
                flex-shrink: 0;
            }
            .notepad-save-option:hover {
                background: #d6d6d6;
            }
            .notepad-save-option:active {
                border: 2px inset #808080;
                padding-top: 7px;
                padding-left: 7px;
            }
            .notepad-save-cancel {
                margin-top: 8px;
                float: right;
                border: 2px outset #dfdfdf;
                background: #c0c0c0;
                min-width: 70px;
                padding: 2px 8px;
                cursor: pointer;
            }
            .notepad-save-cancel:active {
                border: 2px inset #808080;
            }
            .notepad-save-details {
                width: 360px;
            }
            .notepad-save-field-row {
                display: grid;
                grid-template-columns: 90px 1fr;
                align-items: center;
                gap: 8px;
                margin-top: 8px;
            }
            .notepad-save-field-row input,
            .notepad-save-field-row select {
                width: 100%;
                box-sizing: border-box;
                border: 2px inset #808080;
                background: #fff;
                font-size: 11px;
                padding: 1px 3px;
                height: 21px;
            }
            .notepad-save-actions {
                margin-top: 10px;
                display: flex;
                justify-content: flex-end;
                gap: 8px;
            }
            .notepad-save-btn {
                border: 2px outset #dfdfdf;
                background: #c0c0c0;
                min-width: 70px;
                padding: 2px 10px;
                cursor: pointer;
                font-size: 11px;
            }
            .notepad-save-btn:active {
                border: 2px inset #808080;
            }
        </style>
        `,
    initApp: (windowEl, windowInstanceId, webviewId, appDefinition, appInstanceSpecificData, launchData) => {
        const textArea = windowEl.querySelector('#notepad-textarea');
        const menuBar = windowEl.querySelector('.notepad-menu-bar');
        const fileDropdown = windowEl.querySelector('#notepad-file-dropdown');
        const windowTitleEl = windowEl.querySelector('.window-title');

        let currentFileHandle = null;
        let currentFileName = "Untitled";
        let unsavedChanges = false;
        let currentVirtualFileId = (launchData && typeof launchData.virtualFileId === 'string')
            ? launchData.virtualFileId
            : null;

        if (launchData && typeof launchData.virtualFileName === 'string' && launchData.virtualFileName.trim()) {
            currentFileName = launchData.virtualFileName.trim();
        }
        if (launchData && typeof launchData.virtualFileContent === 'string') {
            textArea.value = launchData.virtualFileContent;
            unsavedChanges = false;
        }

        const updateTitle = () => {
            const newTitle = `${unsavedChanges ? '*' : ''}${currentFileName} - Notepad`;
            if (windowTitleEl) windowTitleEl.textContent = newTitle;
            // Potentially call a global function here to update taskbar title if app.js supports it
            // e.g., if (typeof globalUpdateTaskbarTitle === 'function') globalUpdateTaskbarTitle(windowInstanceId, newTitle);
        };

        textArea.addEventListener('input', () => {
            if (!unsavedChanges) {
                unsavedChanges = true;
                updateTitle();
            }
        });

        const closeFileDropdown = () => {
            if (fileDropdown) fileDropdown.style.display = 'none';
            document.removeEventListener('click', outsideClickListener, { capture: true }); // Ensure capture matches for removal
        };

        const outsideClickListener = (event) => {
            // Check if the click is outside the file dropdown AND outside the "File" menu item itself
            if (fileDropdown && !fileDropdown.contains(event.target) &&
                menuBar.querySelector('[data-action="file"]') &&
                !menuBar.querySelector('[data-action="file"]').contains(event.target)) {
                closeFileDropdown();
            }
        };

        menuBar.addEventListener('click', (e) => {
            const targetMenuItem = e.target.closest('.notepad-menu-item');
            if (!targetMenuItem || targetMenuItem.classList.contains('disabled')) {
                // If clicked on a disabled item or not on a menu item, do nothing.
                // Also, if a dropdown is open and click is on another menu item, close it.
                if (fileDropdown.style.display === 'block' && !targetMenuItem.dataset.action === 'file') {
                    closeFileDropdown();
                }
                return;
            }

            const action = targetMenuItem.dataset.action;

            if (action === 'file') {
                if (fileDropdown.style.display === 'block') {
                    closeFileDropdown();
                } else {
                    // Position the dropdown right below the "File" menu item
                    fileDropdown.style.left = targetMenuItem.offsetLeft + 'px';
                    fileDropdown.style.top = (targetMenuItem.parentElement.offsetHeight) + 1 + 'px';
                    fileDropdown.style.display = 'block';
                    // Add listener to close dropdown when clicking outside
                    // Use capture to catch clicks on other elements before they might stop propagation
                    document.addEventListener('click', outsideClickListener, { capture: true });
                }
            } else {
                // For other actions (Edit, Search, Help), they are disabled by class,
                // but if somehow clicked, this would be the fallback.
                // alert(`Notepad ${action} menu clicked - not implemented`);
                closeFileDropdown(); // Close file dropdown if it's open
            }
        });

        fileDropdown.addEventListener('click', async (e) => {
            const targetDropdownItem = e.target.closest('.notepad-dropdown-item');
            if (!targetDropdownItem) return;

            const action = targetDropdownItem.dataset.action;
            closeFileDropdown(); // Close menu after action

            switch (action) {
                case 'new':
                    if (unsavedChanges && !confirm("You have unsaved changes. Are you sure you want to start a new file?")) return;
                    textArea.value = '';
                    currentFileHandle = null;
                    currentVirtualFileId = null;
                    currentFileName = "Untitled";
                    unsavedChanges = false;
                    updateTitle();
                    break;
                case 'open':
                    if (unsavedChanges && !confirm("You have unsaved changes. Are you sure you want to open a new file?")) return;
                    await openFile();
                    break;
                case 'save':
                    await saveFile();
                    break;
                case 'saveas':
                    await saveFileAs();
                    break;
                case 'print':
                    await printDocument();
                    break;
                case 'exit':
                    if (unsavedChanges && !confirm("You have unsaved changes. Are you sure you want to exit?")) return;
                    // Find the close button of the window this notepad instance is in
                    const parentWindow = windowEl.closest('.window');
                    if (parentWindow) {
                        const closeBtn = parentWindow.querySelector('.window-close-btn');
                        if (closeBtn) closeBtn.click();
                    }
                    break;
            }
        });

        async function openFile() {
            if ('showOpenFilePicker' in window) {
                try {
                    const [handle] = await window.showOpenFilePicker({
                        types: [{
                            description: 'Text Documents',
                            accept: { 'text/plain': ['.txt', '.text', '.log', '.md', '.js', '.html', '.css', '.json', '.xml'] }
                        }],
                        multiple: false
                    });
                    const file = await handle.getFile();
                    const contents = await file.text();
                    textArea.value = contents;
                    currentFileHandle = handle;
                    currentVirtualFileId = null;
                    currentFileName = handle.name;
                    unsavedChanges = false;
                    updateTitle();
                } catch (err) {
                    if (err.name === 'AbortError') {
                        console.log('File open aborted by user.');
                    } else {
                        console.error('Error opening file:', err);
                        // Removed the aggressive retry confirm
                        alert('Failed to open file: ' + err.message);
                    }
                }
            } else {
                // Fallback to <input type="file">
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.txt,.text,.log,.md,.js,.html,.css,.json,.xml';
                input.onchange = async (event) => {
                    const file = event.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = (e) => {
                            textArea.value = e.target.result;
                            currentFileHandle = null;
                            currentVirtualFileId = null;
                            currentFileName = file.name;
                            unsavedChanges = false;
                            updateTitle();
                        };
                        reader.readAsText(file);
                    }
                };
                input.style.display = 'none'; // Keep it hidden
                document.body.appendChild(input); // Required for Safari on iOS to work
                input.click();
                document.body.removeChild(input); // Clean up
            }
        }

        async function saveFileContent(handle) {
            try {
                const writable = await handle.createWritable();
                await writable.write(textArea.value);
                await writable.close();
                currentFileName = handle.name;
                unsavedChanges = false;
                updateTitle();
                return true;
            } catch (err) {
                console.error('Error saving file:', err);
                alert('Error saving file: ' + err.message);
                return false;
            }
        }

        async function saveFile() {
            if (currentVirtualFileId && !currentFileHandle) {
                if (window.Win9xDesktopItems && typeof window.Win9xDesktopItems.updateTextDocumentContent === 'function') {
                    window.Win9xDesktopItems.updateTextDocumentContent(currentVirtualFileId, textArea.value, currentFileName);
                }
                unsavedChanges = false;
                updateTitle();
                return;
            }
            if (currentFileHandle) {
                await saveFileContent(currentFileHandle);
            } else {
                const choice = await showSaveDestinationPrompt();
                if (choice === 'desktop') {
                    await saveToDesktop(false);
                    return;
                }
                if (choice === 'device') {
                    await saveToDevice(false);
                }
            }
        }

        function getSafeDefaultFileName() {
            const trimmed = (currentFileName || '').trim();
            if (!trimmed || trimmed.toLowerCase() === 'untitled') {
                return 'Untitled.txt';
            }
            if (!trimmed.includes('.')) {
                return `${trimmed}.txt`;
            }
            return trimmed;
        }

        function sanitizeDesktopFileName(inputName) {
            let fileName = typeof inputName === 'string' ? inputName.trim() : '';
            if (!fileName) {
                fileName = getSafeDefaultFileName();
            }
            fileName = fileName.replace(/[\\/:*?"<>|]/g, '_').trim();
            if (!fileName) {
                fileName = 'Untitled';
            }
            if (!/\.[^.\s]+$/.test(fileName)) {
                fileName = `${fileName}.txt`;
            }
            return fileName;
        }

        function canShareFiles() {
            if (!(navigator && typeof navigator.share === 'function' && typeof navigator.canShare === 'function')) {
                return false;
            }
            if (typeof window.File !== 'function') {
                return false;
            }
            try {
                const fileName = getSafeDefaultFileName();
                const sample = new window.File(['test'], fileName, { type: 'text/plain' });
                return navigator.canShare({ files: [sample] });
            } catch {
                return false;
            }
        }

        async function saveToDesktop(forceNewItem = false) {
            if (!window.Win9xDesktopItems || typeof window.Win9xDesktopItems.createItem !== 'function') {
                alert('Desktop save is not available right now.');
                return false;
            }

            if (!forceNewItem && currentVirtualFileId &&
                typeof window.Win9xDesktopItems.updateTextDocumentContent === 'function') {
                window.Win9xDesktopItems.updateTextDocumentContent(currentVirtualFileId, textArea.value, currentFileName);
                currentFileHandle = null;
                unsavedChanges = false;
                updateTitle();
                return true;
            }

            const chosenName = await showDesktopSaveDetailsDialog(getSafeDefaultFileName());
            if (!chosenName) {
                return false;
            }

            try {
                const item = window.Win9xDesktopItems.createItem('textDocument', {
                    name: chosenName,
                    content: textArea.value,
                });
                if (item && item.id) {
                    currentVirtualFileId = item.id;
                    currentFileHandle = null;
                    currentFileName = item.name || getSafeDefaultFileName();
                    unsavedChanges = false;
                    updateTitle();
                    return true;
                }
                return false;
            } catch (error) {
                console.error('Error saving to desktop:', error);
                alert('Could not save to desktop.');
                return false;
            }
        }

        async function saveToDeviceWithPicker(forcePromptForNewTarget = false) {
            if (!forcePromptForNewTarget && currentFileHandle) {
                return saveFileContent(currentFileHandle);
            }
            try {
                const handle = await window.showSaveFilePicker({
                    suggestedName: getSafeDefaultFileName(),
                    types: [{
                        description: 'Text Documents',
                        accept: { 'text/plain': ['.txt', '.text', '.log', '.md'] }
                    }],
                });
                currentFileHandle = handle;
                currentVirtualFileId = null;
                return saveFileContent(handle);
            } catch (err) {
                if (err.name === 'AbortError') {
                    console.log('File save aborted by user.');
                    return false;
                }
                console.error('Error saving file as:', err);
                alert('Error saving file as: ' + err.message);
                return false;
            }
        }

        async function saveToDeviceWithShare() {
            const fileName = getSafeDefaultFileName();
            const file = new window.File([textArea.value], fileName, { type: 'text/plain' });
            try {
                await navigator.share({
                    files: [file],
                    title: fileName,
                });
                currentVirtualFileId = null;
                currentFileHandle = null;
                currentFileName = fileName;
                unsavedChanges = false;
                updateTitle();
                return true;
            } catch (err) {
                if (err && err.name === 'AbortError') {
                    console.log('Share save aborted by user.');
                    return false;
                }
                console.error('Share save failed:', err);
                return saveToDeviceWithDownload();
            }
        }

        async function saveToDeviceWithDownload() {
            const fileName = getSafeDefaultFileName();
            const blob = new Blob([textArea.value], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            currentVirtualFileId = null;
            currentFileHandle = null;
            currentFileName = fileName;
            unsavedChanges = false;
            updateTitle();
            return true;
        }

        async function saveToDevice(forcePromptForNewTarget = false) {
            if ('showSaveFilePicker' in window) {
                return saveToDeviceWithPicker(forcePromptForNewTarget);
            }
            if (canShareFiles()) {
                return saveToDeviceWithShare();
            }
            return saveToDeviceWithDownload();
        }

        async function saveFileAs() {
            const choice = await showSaveDestinationPrompt();
            if (choice === 'desktop') {
                await saveToDesktop(true);
                return;
            }
            if (choice === 'device') {
                await saveToDevice(true);
            }
        }

        async function printDocument() {
            try {
                const printFrame = document.createElement('iframe');
                printFrame.style.position = 'absolute';
                printFrame.style.width = '0';
                printFrame.style.height = '0';
                printFrame.style.border = '0';
                document.body.appendChild(printFrame);

                const escapedText = textArea.value
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;');
                const frameDoc = printFrame.contentDocument || printFrame.contentWindow.document;
                frameDoc.open();
                frameDoc.write('<html><head><title>' + getSafeDefaultFileName() + '</title></head><body><pre>' + escapedText + '</pre></body></html>');
                frameDoc.close();

                printFrame.contentWindow.focus();
                printFrame.contentWindow.print();

                setTimeout(() => {
                    if (printFrame.parentNode) {
                        printFrame.parentNode.removeChild(printFrame);
                    }
                }, 1000);
            } catch (err) {
                console.error('Error during print:', err);
                alert('Could not open print dialog.');
            }
        }

        function showSaveDestinationPrompt() {
            return new Promise((resolve) => {
                const existing = windowEl.querySelector('.notepad-save-overlay');
                if (existing) {
                    existing.remove();
                }

                const overlay = document.createElement('div');
                overlay.className = 'notepad-save-overlay';
                overlay.innerHTML = `
                    <div class="notepad-save-dialog" role="dialog" aria-modal="true">
                        <div class="notepad-save-title">Save Document</div>
                        <div>Where do you want to save this file?</div>
                        <div class="notepad-save-options">
                            <button type="button" class="notepad-save-option" data-save-dest="desktop">
                                <img src="./directory_closed_cool-0.png" alt="">
                                <span>Save to My Desktop</span>
                            </button>
                            <button type="button" class="notepad-save-option" data-save-dest="device">
                                <img src="./computer_2-1.png" alt="">
                                <span>Save to My Device</span>
                            </button>
                        </div>
                        <button type="button" class="notepad-save-cancel" data-save-dest="cancel">Cancel</button>
                    </div>
                `;

                const close = (choice) => {
                    if (overlay.parentNode) {
                        overlay.parentNode.removeChild(overlay);
                    }
                    resolve(choice);
                };

                overlay.addEventListener('click', (event) => {
                    const option = event.target.closest('[data-save-dest]');
                    if (!option) {
                        return;
                    }
                    const value = option.dataset.saveDest;
                    if (value === 'desktop' || value === 'device') {
                        close(value);
                    } else {
                        close(null);
                    }
                });

                overlay.addEventListener('click', (event) => {
                    if (event.target === overlay) {
                        close(null);
                    }
                });

                windowEl.appendChild(overlay);
            });
        }

        function showDesktopSaveDetailsDialog(defaultName) {
            return new Promise((resolve) => {
                const existing = windowEl.querySelector('.notepad-save-overlay');
                if (existing) {
                    existing.remove();
                }

                const overlay = document.createElement('div');
                overlay.className = 'notepad-save-overlay';
                overlay.innerHTML = `
                    <div class="notepad-save-dialog notepad-save-details" role="dialog" aria-modal="true">
                        <div class="notepad-save-title">Save As</div>
                        <div class="notepad-save-field-row">
                            <label for="notepad-desktop-filename">File name:</label>
                            <input id="notepad-desktop-filename" type="text">
                        </div>
                        <div class="notepad-save-field-row">
                            <label for="notepad-save-type">Save as type:</label>
                            <select id="notepad-save-type">
                                <option>Text Documents (*.txt)</option>
                            </select>
                        </div>
                        <div class="notepad-save-actions">
                            <button type="button" class="notepad-save-btn" data-desktop-save="save">Save</button>
                            <button type="button" class="notepad-save-btn" data-desktop-save="cancel">Cancel</button>
                        </div>
                    </div>
                `;

                const inputEl = overlay.querySelector('#notepad-desktop-filename');
                if (inputEl) {
                    inputEl.value = defaultName;
                }
                const close = (value) => {
                    if (overlay.parentNode) {
                        overlay.parentNode.removeChild(overlay);
                    }
                    resolve(value);
                };

                overlay.addEventListener('click', (event) => {
                    const button = event.target.closest('[data-desktop-save]');
                    if (!button) {
                        return;
                    }
                    if (button.dataset.desktopSave === 'save') {
                        close(sanitizeDesktopFileName(inputEl ? inputEl.value : defaultName));
                    } else {
                        close(null);
                    }
                });

                overlay.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        close(sanitizeDesktopFileName(inputEl ? inputEl.value : defaultName));
                    } else if (event.key === 'Escape') {
                        event.preventDefault();
                        close(null);
                    }
                });

                windowEl.appendChild(overlay);
                if (inputEl) {
                    inputEl.focus();
                    inputEl.select();
                }
            });
        }

        windowEl.addEventListener('keydown', (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
                event.preventDefault();
                if (event.shiftKey) {
                    void saveFileAs();
                } else {
                    void saveFile();
                }
            }
        });

        // Initialize
        updateTitle();
    }
};
