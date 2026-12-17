
function Orders() {
  const orders = [];

  return (
    <section className="page-section">
      <h1>My Orders</h1>
      <p>View your previous orders here.</p>

      {orders.length === 0 ? (
        <div className="empty-message">
          <h3>No orders yet</h3>
          <p>Your orders will appear here after checkout.</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order #{order.id}</h3>
              <p>Total: €{order.total}</p>
              <p>Status: {order.status}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
