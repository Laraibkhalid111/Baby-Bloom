import { createBrowserRouter, Navigate } from 'react-router-dom'
import AddProduct from './AddProduct.jsx'
import Admin from './Admin.jsx'
import App from './App.jsx'
import Checkout from './checkout.jsx'
import Contact from './Contact.jsx'
import Customer from './Customer.jsx'

import Delivery from './Delivery.jsx'
import DeliveryAssignment from './DeliveryAssignment.jsx'

import DeliveryStatus from './DeliveryStatus.jsx'
import EditProduct from './EditProduct.jsx'
import Login from './Login.jsx'
import ManageOrder from './ManageOrder.jsx'
import Review from './Review.jsx'
import RiderSignup from './RiderSignup.jsx'
import Signup from './Signup.jsx'
import Orders from './Orders.jsx'

function ProtectedRoute({ tokenKey, loginPath, children }) {
  const token = localStorage.getItem(tokenKey)
  return token ? children : <Navigate to={loginPath} replace />
}

export const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/admin', element: <ProtectedRoute tokenKey="adminAccessToken" loginPath="/login/admin"><Admin /></ProtectedRoute> },
  { path: '/admin/add-product', element: <ProtectedRoute tokenKey="adminAccessToken" loginPath="/login/admin"><Admin form={<AddProduct />} /></ProtectedRoute> },
  { path: '/admin/edit-product', element: <ProtectedRoute tokenKey="adminAccessToken" loginPath="/login/admin"><Admin form={<EditProduct />} /></ProtectedRoute> },
  { path: '/admin/manage-order', element: <ProtectedRoute tokenKey="adminAccessToken" loginPath="/login/admin"><Admin form={<ManageOrder />} /></ProtectedRoute> },
  { path: '/admin/create-rider', element: <ProtectedRoute tokenKey="adminAccessToken" loginPath="/login/admin"><Admin form={<RiderSignup />} /></ProtectedRoute> },
  { path: '/admin/products', element: <Navigate to="/admin/add-product" replace /> },
  { path: '/admin/orders', element: <Navigate to="/admin/manage-order" replace /> },
  { path: '/delivery', element: <ProtectedRoute tokenKey="riderAccessToken" loginPath="/login/rider"><Delivery /></ProtectedRoute> },
  { path: '/rider', element: <Navigate to="/delivery" replace /> },
  { path: '/delivery/assignment', element: <ProtectedRoute tokenKey="adminAccessToken" loginPath="/login/admin"><Delivery form={<DeliveryAssignment />} /></ProtectedRoute> },
  { path: '/delivery/status', element: <ProtectedRoute tokenKey="riderAccessToken" loginPath="/login/rider"><Delivery form={<DeliveryStatus />} /></ProtectedRoute> },
  { path: '/rider/deliveries', element: <Navigate to="/delivery" replace /> },
  { path: '/rider/delivery-status', element: <Navigate to="/delivery/status" replace /> },
  { path: '/customer', element: <ProtectedRoute tokenKey="customerAccessToken" loginPath="/login/customer"><Customer /></ProtectedRoute> },
  { path: '/customer/checkout', element: <ProtectedRoute tokenKey="customerAccessToken" loginPath="/login/customer"><Customer form={<Checkout />} /></ProtectedRoute> },
  { path: '/customer/orders', element: <ProtectedRoute tokenKey="customerAccessToken" loginPath="/login/customer"><Customer form={<Orders />} /></ProtectedRoute> },
  { path: '/customer/profile', element: <Navigate to="/customer" replace /> },
  { path: '/customer/review', element: <ProtectedRoute tokenKey="customerAccessToken" loginPath="/login/customer"><Customer form={<Review />} /></ProtectedRoute> },
  { path: '/customer/contact', element: <Customer form={<Contact />} /> },
  { path: '/login', element: <Login /> },
  { path: '/login/customer', element: <Login role="customer" /> },
  { path: '/login/admin', element: <Login role="admin" /> },
  { path: '/login/rider', element: <Login role="rider" /> },
  { path: '/signup', element: <Signup /> },
])
