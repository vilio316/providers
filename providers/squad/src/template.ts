export const template = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Sanwo Checkout</title>
</head>
<body style="background-color:#fff;height:100vh">
  <script>
    {{sanwoBridge}}

    var params = {{params}};

    function initPayment() {
      try {
        var squadInstance = new squad({
        onClose: () => sanwoCallback('cancelled', {}) ,
        onLoad: () => sanwoCallback('loaded', {}),
        onSuccess: () => sanwoCallback('success', {raw: response }), 
        key: params.publicKey, 
        amount: params.amount, 
        currency_code: params.currency, 
        email: params.email, 
        transaction_ref: params.reference
        })
        squadInstance.setup()
        squadInstance.open()
      } catch(e) {
        sanwoCallback('error', { message: e.message });
      }
    }

    // Load your provider's SDK script dynamically
    var script = document.createElement('script');
    script.src = "https://checkout.squadco.com/widget/squad.min.js";
    script.onload = initPayment;
    script.onerror = function() {
      sanwoCallback('error', { message: 'Failed to load My Provider SDK' });
    };
    document.body.appendChild(script);
  <\/script>
</body>
</html>`;
