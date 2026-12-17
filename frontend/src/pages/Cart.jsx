
function Cart({ cart, onRemove }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="page-section">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="empty-message">
          Your cart is empty.
        </p>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>€{(item.price * item.quantity).toFixed(2)}</p>
                </div>

                <button
                  className="remove-button"
                  onClick={() => onRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h2>Total: €{total.toFixed(2)}</h2>
            <button className="primary-button" disabled>
              Checkout coming soon
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
