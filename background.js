chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "openAndClickSeat") {
        
        chrome.tabs.create({ url: request.url }, (newTab) => {
            
          
            setTimeout(() => {
                
                chrome.scripting.executeScript({
                    target: { tabId: newTab.id },
                    files: ["content.js"],
                }, () => {
                    console.log(`Content script injected into tab: ${newTab.id}`);
  
                    chrome.tabs.sendMessage(newTab.id, {
                        action: "selectSeats",
                        count: request.count
                    }, (response) => {
                        console.log('Response from content script:', response);
                    });
                });
            }, 20000); 
        });
  
        sendResponse({ status: "success" });
    }
  });

