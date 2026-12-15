// 1. Pehle helper functions banate hain jo Promise return karein
function fetchUser(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "Mohd", preferences: "Tech" });
    }, 1000);
  });
}

function fetchOrders(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Laptop", "Mouse"]);
    }, 1000);
  });
}

function fetchRecommendations(preferences, orders) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([`More ${preferences} items based on ${orders[0]}`]);
    }, 1000);
  });
}

// main async function
async function getUserDashboard(userId) {
  try {
    console.log("Loading...");
    const user = await fetchUser(userId);
    console.log("User mil gaya:", user.name);

    const orders = await fetchOrders(user.id);
    console.log("Orders mil gaye:", orders);

    const recommendations = await fetchRecommendations(
      user.preferences,
      orders,
    );
    console.log("Dashboard ready:", recommendations);
  } catch (error) {
    console.error("Failed to load dashboard:", error);
  }
}

getUserDashboard(101);
