import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { getOrders, getRiders, submitManageOrder } from './api.jsx'
import { useEffect, useState } from 'react'

const manageOrderSchema = z.object({
  orderId: z.string().min(1, 'Order is required'),
  riderId: z.string().min(1, 'Rider is required'),
  orderStatus: z.string().min(1, 'Order status is required')
})

function ManageOrder() {
  const [orders, setOrders] = useState([])
  const [riders, setRiders] = useState([])
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(manageOrderSchema) })

  useEffect(() => {
    Promise.all([getOrders('adminAccessToken'), getRiders()]).then(([ordersResponse, ridersResponse]) => {
      setOrders(ordersResponse.data)
      setRiders(ridersResponse.data)
    })
  }, [])

  async function onSubmit(data) {
    const response = await submitManageOrder(data)
    alert(response.data.message)
    const ordersResponse = await getOrders('adminAccessToken')
    setOrders(ordersResponse.data)
  }
  return (
    <div
      className="container py-5"
    >
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h1 className="h3 text-primary mb-2">Baby Bloom</h1>
            <h2 className="h4 mb-0">Manage Order</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="table-responsive">
              <table className="table table-bordered align-middle mb-0">
                <thead>
                  <tr>
                    <th scope="col">Order ID</th>
                    <th scope="col">Customer Name</th>
                    <th scope="col">Products Quantities</th>
                    <th scope="col">Total (PKR)</th>
                    <th scope="col">Payment Method / Status</th>
                    <th scope="col">Delivery Status</th>
                    <th scope="col">Delivery Person</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <label className="visually-hidden" htmlFor="orderId">
                        Order ID
                      </label>
                      <select
                        id="orderId"
                        name="orderId"
                        className="form-select"
                        defaultValue=""
                        required {...register("orderId")}>
                        <option value="" disabled>Select an order</option>
                        {orders.map((order) => <option key={order._id} value={order._id}>Order {order._id} - {order.fullName}</option>)}
                      </select>
                    {errors.orderId && <span className="text-danger d-block">{errors.orderId.message}</span>}
                    </td>
                    <td>
                      No order data available
                    </td>
                    <td>
                      <label className="visually-hidden" htmlFor="productName">
                        Product Name
                      </label>
                      No order data available
                    </td>
                    <td>
                      No order data available
                    </td>
                    <td>
                      <select className="form-select" defaultValue="" required {...register("orderStatus")}>
                        <option value="" disabled>Select status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="assigned">Assigned</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      {errors.orderStatus && <span className="text-danger d-block">{errors.orderStatus.message}</span>}
                    </td>
                    <td>
                      <label className="visually-hidden" htmlFor="rider">
                        Delivery Person
                      </label>
                      <select
                        id="rider"
                        name="rider"
                        className="form-select"
                        defaultValue=""
                        required
                        {...register("riderId")}>
                        <option value="" disabled>Select delivery person</option>
                        {riders.map((rider) => <option key={rider._id} value={rider._id}>{rider.fullName} - {rider.email}</option>)}
                      </select>
                    {errors.riderId && <span className="text-danger d-block">{errors.riderId.message}</span>}
                    </td>
                    <td>
                      <button type="submit" className="btn btn-primary text-nowrap">
                        Update Order
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </form>
          <div className="mt-5">
            <h2 className="h4">Customer Orders</h2>
            {orders.length === 0 ? <p>No orders found.</p> : orders.map((order) => {
              const rider = riders.find((item) => item._id === order.riderId)
              return (
                <div className="card mb-3" key={order._id}>
                  <div className="card-body">
                    <h3 className="h5">Order {order._id}</h3>
                    <p className="mb-1"><strong>Customer:</strong> {order.fullName} ({order.email})</p>
                    <p className="mb-1"><strong>Products:</strong> {order.items?.map((item) => `${item.productName} x ${item.quantity}`).join(', ') || 'No products listed'}</p>
                    <p className="mb-1"><strong>Total:</strong> Rs. {order.totalAmount}</p>
                    <p className="mb-1"><strong>Address:</strong> {order.address}, {order.area}, {order.city}</p>
                    <p className="mb-1"><strong>Payment:</strong> {order.paymentMethod} ({order.paymentStatus})</p>
                    <p className="mb-1"><strong>Status:</strong> {order.orderStatus}</p>
                    <p className="mb-0"><strong>Rider:</strong> {rider?.fullName || 'Not assigned'} | <strong>Order date:</strong> {order.createdAt ? new Date(order.createdAt).toLocaleString() : 'Not available'}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ManageOrder
