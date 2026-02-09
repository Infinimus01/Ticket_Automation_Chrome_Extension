# Ticket Automation Chrome Extension

> **Note**: This project is capable of interacting with live ticketing platforms. It is intended for **educational purposes** to demonstrate browser automation, DOM manipulation, and Chrome Extension architecture. Use responsibly.

## 📌 Overview

This project is a sophisticated **Chrome Extension** built to automate user interactions on high-demand ticketing websites. It leverages **Manifest V3** and modern JavaScript to simulate human-like behavior, navigating through complex seat selection interfaces and cart management flows automatically.

The extension identifies available inventory (seeds) on an SVG map, manages the "Add to Cart" asynchronous flow, and proceeds to reservation—drastically reducing the time required to secure tickets for events.

## 🚀 Key Features

- **Automated Seat Discovery**: Intelligently parses SVG maps to identify `circle.available` elements, ignoring reserved or unavailable seats.
- **Smart Cart Management**: Handles the interaction loop of selecting a seat, clicking "Add to order", and waiting for cart confirmation.
- **Manifest V3 Architecture**: Utilizes the latest Chrome Extension standard with Service Workers for background task management.
- **Dynamic Script Injection**: Uses `chrome.scripting` API to programmatically inject control logic into target tabs only when triggered.
- **Resilient Retry Logic**: Includes exponential backoff and retry mechanisms for "Reserve" buttons to handle network latency or high server load.

## 🛠 Tech Stack

- **Core**: JavaScript (ES6+), HTML5, CSS3
- **Platform**: Google Chrome Extension (Manifest V3)
- **APIs Used**: 
  - `chrome.scripting` (Dynamic Code Execution)
  - `chrome.tabs` (Tab Management)
  - `chrome.runtime` (Message Passing)
  - `chrome.storage` (State Persistence)
- **Techniques**: DOM Event Dispatching, Async/Await Pattern, Service Workers.

## 🏗 Architecture

The extension follows an event-driven architecture separating concerns between the UI, background processing, and page interaction.

```mermaid
graph TD
    A[Popup UI] -- "1. Init Action" --> B(Background Service Worker)
    B -- "2. Create Tab" --> C[Target Website]
    B -- "3. Inject Script" --> D(Content Script)
    D -- "4. Select Seats & Add to Cart" --> C
    D -- "5. Status Update" --> B
```

1. **Popup**: User initiates the automation sequence.
2. **Background Worker**: Orchestrates the process, opens the target URL, and waits for DOM readiness.
3. **Content Script**: Injected dynamically; it scrapes the DOM, executes logic, and interacts with specific UI elements (SVG seats, calls-to-action).

## 💻 Installation & Usage

1. **Clone the Repository**
   ```bash
   git clone https://github.com/yourusername/ticket-automation-ext.git
   cd ticket-automation-ext
   ```
2. **Load into Chrome**
   - Open Chrome and navigate to `chrome://extensions/`.
   - Toggle **Developer mode** in the top right.
   - Click **Load unpacked**.
   - Select the project directory.

3. **Run the Automation**
   - Click the extension icon in the toolbar.
   - Press the **"Click Me"** button to start the workflow.
   - The extension will open the target event page and begin the seat selection process.

## 🧩 Code Highlight

The core logic handles the asynchronous nature of web apps, waiting for UI updates between actions to prevent race conditions.

```javascript
// Example: Intelligent Seat Selection Loop
while (clicked < count) {
  const seats = document.querySelectorAll('circle.available');
  
  // Dispatch native events to simulate genuine user interaction
  const clickEvent = new MouseEvent('click', {
    bubbles: true,
    view: window
  });
  
  seats[i].dispatchEvent(clickEvent);
  await waitForCartUpdate(); // Custom async pauser
}
```

## ⚖️ Disclaimer

This software is provided "as is", without warranty of any kind. The author is not responsible for any bans, lost tickets, or issues arising from the use of this tool on third-party websites.
