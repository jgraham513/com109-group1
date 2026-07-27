$(document).ready(function() {
  // 1. Initialize data from Local Storage
  // We check for 'gusteauVouchers'. If empty, we default to an empty array [].
  let storedVouchers = JSON.parse(localStorage.getItem('gusteauVouchers')) || [];
  let currentBalance = 0;

  // Cache our DOM elements as jQuery objects
  const $emptyState = $('#voucher-empty-state');
  const $formState = $('#voucher-form-state');
  const $listState = $('#voucher-list-state');
  const $vouchersContainer = $('#purchased-vouchers-container');
  const $balanceDisplays = $('.balance-amount');
  const $purchaseForm = $('#voucher-checkout-form');

  // 2. Function to Render Vouchers & Update UI
  function renderVouchers() {
    $vouchersContainer.empty(); // Clear the current list in the DOM
    currentBalance = 0; // Reset balance to recount

    if (storedVouchers.length === 0) {
      // If no vouchers exist, show the empty state
      $emptyState.show();
      $listState.hide();
      $formState.hide();
    } else {
      // If vouchers exist, loop through them and build the UI
      storedVouchers.forEach(function(voucher) {
        currentBalance += voucher.amount;
        
        // Create the pill element using jQuery
        const $pill = $('<div>', { class: 'voucher-pill' }).html(`
          <span class="voucher-pill-text">${voucher.buyerName} - €${voucher.amount.toFixed(2)}</span>
          <button class="btn-view-edit">View / Edit</button>
        `);
        
        $vouchersContainer.append($pill);
      });

      // Update the balance text across the app
      $balanceDisplays.text(`€${currentBalance.toFixed(2)}`);
      
      // Update UI visibility
      $emptyState.hide();
      $formState.hide();
      $listState.show();
    }
  }

  // Run the render function immediately on page load
  renderVouchers();

  // 3. Navigation / Button Clicks (Using jQuery .on() and .fadeIn())
  $('#btn-show-form, #btn-buy-more').on('click', function() {
    $emptyState.hide();
    $listState.hide();
    $formState.fadeIn(300); // Adding a smooth fade-in effect via jQuery
  });

  $('#btn-cancel').on('click', function() {
    $formState.hide();
    renderVouchers(); // Re-evaluates what to show based on local storage
  });

  // 4. Handle Form Submission
  $purchaseForm.on('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    // Add a console log to prove the button click is working!
    console.log("Form submitted!"); 

    // Get values using the exact IDs from the new form
    const amountStr = $('#voucher-value').val(); 
    const amount = parseFloat(amountStr);
    
    // Grabbing the sender's name
    const buyerName = $('#sender-name').val(); 

    // Create a new voucher object
    const newVoucher = {
      buyerName: buyerName,
      amount: amount,
      date: new Date().toISOString().split('T')[0]
    };

    console.log("Saving this voucher:", newVoucher);

    // Push the new voucher into our array
    storedVouchers.push(newVoucher);
    
    // Save the updated array back into Local Storage
    localStorage.setItem('gusteauVouchers', JSON.stringify(storedVouchers));

    // Reset the form inputs
    this.reset();
    
    // Re-render the UI to show the newly added voucher
    renderVouchers();
  });
});