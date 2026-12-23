const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const getMeals = async (signal) => {
  const response = await fetch("/api/meals", {
    signal,
  });
  if (!response.ok) {
    throw new Error("failed to get available meals!");
  }
  return response.json();
};

export const placeOrder = async (order) => {
  const response = await fetch("/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });
  if (!response.ok) {
    throw new Error("Error while placing the order");
  }
  return response.json();
};

export const sendHttpRequest = async (endpoint, config) => {
  const response = await fetch(endpoint, config);
  const responseData = await response.json();
  if (!response.ok) {
    throw new Error(responseData.message || "Something went wrong! Try Again.");
  }
  return responseData;
};
