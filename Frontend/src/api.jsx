
import axios from "axios";

const authConfig = (tokenKey) => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem(tokenKey)}`
  }
});

// ADMIN - PRODUCT

export async function addProductAxiosFunction(data) {
  return await axios.post("http://localhost:3000/AddProduct", data, authConfig("adminAccessToken"));
}

export async function editProductAxiosFunction(data) {
  return await axios.post("http://localhost:3000/edit", data, authConfig("adminAccessToken"));
}

export async function submitEditProduct(data) {
  return await axios.post("http://localhost:3000/edit", data, authConfig("adminAccessToken"));
}

export async function getProducts() {
  return await axios.get("http://localhost:3000/Products");
}

export async function deleteProduct(data) {
  return await axios.delete("http://localhost:3000/", { data, ...authConfig("adminAccessToken") });
}




// ADMIN - ORDER

export async function submitManageOrder(data) {
  return await axios.put("http://localhost:3000/Orders", data, authConfig("adminAccessToken"));
}

export async function deleteOrder(orderId) {
  return await axios.delete("http://localhost:3000/Orders/" + orderId, authConfig("adminAccessToken"));
}

export async function getOrders() {
  const tokenKey = localStorage.getItem("customerAccessToken") ? "customerAccessToken" : "adminAccessToken";
  return await axios.get("http://localhost:3000/Orders", authConfig(tokenKey));
}


// ADMIN - LOGIN

export async function submitAdminLogin(data) {
  const response = await axios.post("http://localhost:3000/AdminLogin", data);
  localStorage.setItem("adminAccessToken", response.data.accessToken);
  return response;
}


// CUSTOMER - SIGNUP AND LOGIN

export async function submitSignup(data) {
  return await axios.post("http://localhost:3000/Signup", data);
}

export async function submitLogin(data) {
  const response = await axios.post("http://localhost:3000/Login", data);
  localStorage.setItem("customerAccessToken", response.data.accessToken);
  return response;
}

export async function submitRiderLogin(data) {
  const response = await axios.post("http://localhost:3000/RiderLogin", data);
  localStorage.setItem("riderAccessToken", response.data.accessToken);
  return response;
}


// CUSTOMER - CHECKOUT

export async function submitCheckout(data) {
  return await axios.post("http://localhost:3000/Checkout", data, authConfig("customerAccessToken"));
}


// CUSTOMER - CONTACT

export async function submitContact(data) {
  return await axios.post("http://localhost:3000/Contact", data);
}


// CUSTOMER - REVIEW

export async function submitReview(data) {
  return await axios.post("http://localhost:3000/Review", data, authConfig("customerAccessToken"));
}


// DELIVERY RIDER

export async function submitDeliveryAssignment(data) {
  return await axios.post("http://localhost:3000/DeliveryAssignment", data, authConfig("adminAccessToken"));
}

export async function submitDeliveryStatus(data) {
  return await axios.put("http://localhost:3000/DeliveryStatus/" + data.orderId, data, authConfig("riderAccessToken"));
}

export async function getDeliveries() {
  const tokenKey = localStorage.getItem("riderAccessToken") ? "riderAccessToken" : "adminAccessToken";
  return await axios.get("http://localhost:3000/Deliveries", authConfig(tokenKey));
}

export async function getDeliveryById(id) {
  const tokenKey = localStorage.getItem("riderAccessToken") ? "riderAccessToken" : "adminAccessToken";
  return await axios.get("http://localhost:3000/Deliveries/" + id, authConfig(tokenKey));
}
