import { loginUser } from "../api"; // Import your bridge

const handleLogin = async () => {
  try {
    const response = await loginUser({ email, password });
    console.log("Success:", response.data);
    // Move to your next screen here
  } catch (error) {
    console.error("Login failed:", error.response?.data?.message || error.message);
  }
};
