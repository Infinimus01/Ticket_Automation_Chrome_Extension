{(async function selectSeats(count) {
  try {
    // Initial delay to allow the webpage to load completely
    await new Promise(resolve => setTimeout(resolve, 20000)); 

    let clicked = 0;

    // Keep selecting until the desired count is reached
    while (clicked < count) {
      // Re-fetch the available seats list to get the most up-to-date state
      const seats = document.querySelectorAll('circle.available');
      console.log(`${seats.length} seats found.`);

      if (seats.length === 0) {
        console.error('No seats available.');
        break;  // Exit loop if no seats are available
      }

      // Try to find the next available seat
      let seatFound = false;
      for (let i = 0; i < seats.length && clicked < count; i++) {
        // Ensure seat is available and not reserved
        if (seats[i].classList.contains('available') && !seats[i].classList.contains('reserved')) { 
          const clickEvent = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window,
          });

          // Click the seat
          seats[i].dispatchEvent(clickEvent);
          console.log(`Seat clicked:`, seats[i]);

          // Allow the seat click to process
          await new Promise(resolve => setTimeout(resolve, 3000)); 

          // Find and click the "Add to order" button
          const button = Array.from(document.querySelectorAll('button span'))
            .find(span => span.textContent.trim() === 'Add to order')
            ?.parentElement;

          if (button) {
            button.dispatchEvent(
              new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                view: window,
              })
            );
            console.log(`Seat added to cart.`);

            // Mark seat as reserved to prevent deselection
            seats[i].classList.add('reserved');
            clicked++;
            seatFound = true;
          } else {
            console.error(`Add to Cart button not found for seat ${i + 1}`);
          }

          // Allow time for cart operation to complete
          await new Promise(resolve => setTimeout(resolve, 3000)); 

          // Check if enough seats have been clicked
          if (clicked === count) {
            console.log(`${clicked} seats successfully selected and added to cart.`);

            // Retry mechanism: Check for the "Reserve Seats and Continue" button with multiple attempts
            let attempts = 0;
            let reserveButton = null;

            while (attempts < 5 && !reserveButton) {
              reserveButton = document.querySelector(
                "button.MuiButtonBase-root.MuiButton-root.MuiButton-primary.MuiButton-primaryPrimary.MuiButton-sizeLarge.MuiButton-primarySizeLarge.MuiButton-colorPrimary.MuiButton-fullWidth.css-j4dfer"
              );

              if (reserveButton && !reserveButton.disabled) {  // Check if the button is enabled
                reserveButton.dispatchEvent(
                  new MouseEvent('click', {
                    bubbles: true,
                    cancelable: true,
                    view: window,
                  })
                );
                console.log("Reserve Seats and Continue button clicked.");
                break;
              } else {
                console.log(`Attempt ${attempts + 1}: Reserve button not found or not clickable. Retrying...`);
                attempts++;
                await new Promise(resolve => setTimeout(resolve, 2000)); // Delay before retrying
              }
            }

            if (attempts === 5 && !reserveButton) {
              console.error("Reserve Seats and Continue button not found after multiple attempts.");
            }

            // Exit the loop as the required number of seats are selected
            break;
          }
        }
      }

      // If no seat was found in the current iteration, break out of the loop
      if (!seatFound) {
        console.error('Could not find a suitable available seat to select.');
        break;
      }

      // Delay between each loop to allow UI updates
      await new Promise(resolve => setTimeout(resolve, 3000));
    }

    if (clicked < count) {
      console.error('Not enough available seats to select.');
    }
  } catch (error) {
    console.error('An error occurred while trying to select seats:', error);
  }
})(8); // Adjust the number of seats here, e.g., 8

// Signal Puppeteer that the process is done
localStorage.setItem('seatSelectionDone', 'true');
console.log('Seat selection completed. Signal sent to Puppeteer.');

}






