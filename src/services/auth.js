export const isLoggedIn = () => localStorage.getItem("isLoggedIn") === "true";

export const login = ({ name, phone }) => {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userName", name);
  localStorage.setItem("userPhone", phone);
};

export const logout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userName");
  localStorage.removeItem("userPhone");
};