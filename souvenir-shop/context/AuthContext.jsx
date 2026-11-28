import { useState } from "react";
import Cookies from "js-cookie";
import AuthContext from "./AuthContextObject";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = Cookies.get("user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const isAuthenticated = Boolean(user);

  function signUp(username, email, password) {
    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = savedUsers.some((item) => item.email === email);

    if (userExists) {
      return { success: false, message: "Email already exists" };
    }

    const newUser = {
      id: Date.now(),
      username,
      email,
      password,
    };

    localStorage.setItem("users", JSON.stringify([...savedUsers, newUser]));

    return { success: true, message: "Registration successful" };
  }

  function signIn(email, password) {
    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const foundUser = savedUsers.find(
      (item) => item.email === email && item.password === password,
    );

    if (!foundUser) {
      return { success: false, message: "Invalid email or password" };
    }

    const userData = {
      id: foundUser.id,
      username: foundUser.username,
      email: foundUser.email,
    };

    Cookies.set("user", JSON.stringify(userData), { expires: 7 });

    setUser(userData);

    return { success: true };
  }

  function signOut() {
    Cookies.remove("user");
    setUser(null);
  }

  const value = {
    user,
    isAuthenticated,
    signUp,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
