const btn = document.querySelector(".clickMe");

btn.addEventListener("click", () => {
    const message = {
        action: "openAndClickSeat",
        url: "https://www.smartfinancialcentre.net/events/new-years-comedy-jam/tickets/AF044F53-3CB6-44B1-AC94-B5C3F73A7418",
        count: 8,
    };
    console.log("Sending message to background script:", message);
    chrome.runtime.sendMessage(message, (response) => {
        if (response?.status === "success") {
            console.log("Seat selection process started successfully!");
        } else {
            console.error("Failed to start seat selection.", response);
        }
    });
});



