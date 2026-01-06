let cart = [];
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

function updateCart() {
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.textContent = item.name;
    const span = document.createElement('span');
    span.textContent = `$${item.price}`;
    li.appendChild(span);
    cartItems.appendChild(li);
    total += item.price;
  });
  cartTotal.textContent = total;
}

document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    const name = card.querySelector('.card-title').textContent;
    const price = parseFloat(card.querySelector('.card-text').textContent.replace('$',''));
    cart.push({name, price});
    updateCart();
  });
});

document.getElementById('checkout-btn')?.addEventListener('click', () => {
  if(cart.length === 0) { alert('Your cart is empty!'); return; }
  alert('Thank you for your purchase!');
  cart = [];
  updateCart();
});

