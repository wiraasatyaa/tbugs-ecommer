const cart = [];

    function addToCart(button, productName, price) {
      cart.push({ productName, price });
      updateCartCount();
      renderCartItems();
      alert(`${productName} berhasil ditambahkan ke keranjang!`);
    }

    function updateCartCount() {
      document.getElementById('cart-count').innerText = cart.length;
    }

    function toggleCartMenu() {
      const cartMenu = document.getElementById('cart-menu');
      cartMenu.style.display = cartMenu.style.display === 'block' ? 'none' : 'block';
    }

    function removeFromCart(index) {
      cart.splice(index, 1);
      updateCartCount();
      renderCartItems();
    }

    function renderCartItems() {
      const cartItemsContainer = document.getElementById('cart-items');
      cartItemsContainer.innerHTML = '';

      if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Keranjang masih kosong.</p>';
        return;
      }

      let total = 0;
      cart.forEach((item, index) => {
        const numericPrice = parseInt(item.price.replace(/[^0-9]/g, ''));
        total += numericPrice;

        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.style.marginBottom = '15px';
        itemElement.innerHTML = `
          <strong>${item.productName}</strong><br>
          <span>${item.price}</span><br>
           <span>Ukuran: ${item.size}</span><br>
          <button onclick="removeFromCart(${index})" style="margin-top:5px; padding:5px 10px; background:#111; color:white; border:none; border-radius:8px; cursor:pointer;">Hapus</button>
        `;
        cartItemsContainer.appendChild(itemElement);
      });

      const totalElement = document.createElement('div');
      totalElement.style.marginTop = '20px';
      totalElement.style.fontWeight = 'bold';
      totalElement.innerHTML = `Total: Rp${total.toLocaleString('id-ID')}`;
      cartItemsContainer.appendChild(totalElement);
    }