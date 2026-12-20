import { Navbar } from './App.jsx'
import RiderMenu from './RiderMenu.jsx'
import { getOrders, submitRiderOrderStatus } from './api.jsx'
import { useEffect, useState } from 'react'

function Delivery({ form }) {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    getOrders('riderAccessToken').then((response) => setOrders(response.data))
  }, [])

  async function updateStatus(orderId, orderStatus) {
    const response = await submitRiderOrderStatus({ orderId, orderStatus })
    alert(response.data.message)
    const updatedOrders = await getOrders('riderAccessToken')
    setOrders(updatedOrders.data)
  }

  return (
    <>
      <Navbar />
      <div className="container py-4">
        <RiderMenu />
        <h1 className="text-primary mt-4">Rider</h1>
        {!form && <div className="row g-4 mt-2">
          {orders.map((order) => (
            <div className="col-12 col-lg-6" key={order._id}>
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Order {order._id}</h5>
                  <p className="mb-1">Customer: {order.fullName}</p>
                  <p className="mb-1">Address: {order.address}, {order.area}, {order.city}</p>
                  <p className="mb-3">Status: {order.orderStatus}</p>
                  <div className="d-flex gap-2 flex-wrap">
                    <button className="btn btn-outline-primary" onClick={() => updateStatus(order._id, 'picked-up')}>Picked Up</button>
                    <button className="btn btn-outline-primary" onClick={() => updateStatus(order._id, 'out-for-delivery')}>Out for Delivery</button>
                    <button className="btn btn-primary" onClick={() => updateStatus(order._id, 'delivered')}>Delivered</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {orders.length === 0 && <p className="text-muted">No assigned orders.</p>}
        </div>}
        <div>{form}</div>
      </div>
    </>
  )
}

export default Delivery
