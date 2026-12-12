// utils/auth.js
import { jwtDecode } from "jwt-decode";

export function isTokenValid(token) {
  if (!token) return false;

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000; // in seconds

    return decoded.exp > currentTime;
  } catch (error) {
    return false;
  }
}
// export const logout = () => {
//   localStorage.removeItem("token");
//   navigate("/account/login");
// };

// Get token from localStorage
export const getToken = () => localStorage.getItem("token");

// Decode token and get expiry
export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const { exp } = jwtDecode(token);
    return Date.now() >= exp * 1000; // Convert exp to ms
  } catch (err) {
    return true; // Invalid token
  }
};

// Auto logout on expiry
// export const setupAutoLogout = () => {
//   const token = getToken();
//   if (!token) return;

//   try {
//     const { exp } = jwtDecode(token);
//     const delay = exp * 1000 - Date.now();

//     if (delay <= 0) {
//       logout(); // Token already expired
//     } else {
//       setTimeout(() => {
//         logout(); // Token expired, force logout
//       }, delay);
//     }
//   } catch (err) {
//     logout(); // Token was invalid
//   }
// };