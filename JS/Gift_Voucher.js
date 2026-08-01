$(document).ready(function() {
  //Checking Local Storage for "gusteauVouchers"
  let storedVouchers = JSON.parse(localStorage.getItem('gusteauVouchers')) || [];
  let currentBalance = 0;

  //Using J querry to store elements
  const $emptyState = $('#voucher-empty-state');
  const $formState = $('#voucher-form-state');
  const $listState = $('#voucher-list-state');
  const $vouchersContainer = $('#purchased-vouchers-container');
  const $balanceDisplays = $('.balance-amount');
  const $purchaseForm = $('#voucher-checkout-form');

  //Function to Render Vouchers & Update UI
  function renderVouchers() {
    $vouchersContainer.empty();
    currentBalance = 0;

    if (storedVouchers.length === 0) {
      //If no vouchers exist, empty state
      $emptyState.show();
      $listState.hide();
      $formState.hide();
    } else {
      //If vouchers, loop through build them
      storedVouchers.forEach(function(voucher) {
        currentBalance += voucher.amount;
        
        //Create pill for voucher
        const $pill = $('<div>', { class: 'voucher-pill' }).html(`
          <span class="voucher-pill-text">${voucher.buyerName} - €${voucher.amount.toFixed(2)}</span>
          <button class="btn-view-edit">View / Edit</button>
        `);
        
        $vouchersContainer.append($pill);
      });

      $emptyState.hide();
      $formState.hide();
      $listState.show();
    }
  }

  renderVouchers();

  //Navigation/Button Clicks
  $('#btn-show-form, #btn-buy-more').on('click', function() {
    $emptyState.hide();
    $listState.hide();
    $formState.fadeIn(300);
  });

  $('#btn-cancel').on('click', function() {
    $formState.hide();
    renderVouchers();
  });

  $purchaseForm.on('submit', function(e) {
    e.preventDefault();
    console.log("Form submitted!"); 

    const amountStr = $('#voucher-value').val(); 
    const amount = parseFloat(amountStr);
    const buyerName = $('#sender-name').val(); 

    //Create new voucher 
    const newVoucher = {
      buyerName: buyerName,
      amount: amount,
      date: new Date().toISOString().split('T')[0]
    };

    console.log("Saving this voucher:", newVoucher);
    storedVouchers.push(newVoucher);
    localStorage.setItem('gusteauVouchers', JSON.stringify(storedVouchers));
    this.reset();
    renderVouchers();
  });
});