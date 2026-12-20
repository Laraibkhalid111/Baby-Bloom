import { useEffect, useState } from 'react'
import { getOrders } from './api.jsx'

function Orders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    getOrders('customerAccessToken').then((response) => setOrders(response.data)).catch((error) => console.error('Unable to load orders:', error))
  }, [])

  return <div className="container py-4">
    <h2 className="text-primary">My Orders</h2>
    {orders.length === 0 ? <p>No orders found.</p> : orders.map((order) => <div className="card mb-3" key={order._id}><div className="card-body"><p className="mb-1"><strong>Order:</strong> {order._id}</p><p className="mb-1"><strong>Status:</strong> {order.orderStatus}</p><p className="mb-0"><strong>Total:</strong> Rs. {order.totalAmount}</p></div></div>)}
  </div>
}

export default Orders
