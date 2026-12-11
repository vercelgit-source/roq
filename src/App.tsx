
import { useState } from "react";
import "./App.css";

type User = {
  username: string;
  email: string;
  password: string;
};

function App() {
  const [page, setPage] = useState("login");

  const [users, setUsers] = useState<User[]>([]);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  
  const [showPopup, setShowPopup] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState("");

  
  const showMessage = (text: string, type: string) => {
    setMessage(text);
    setMessageType(type);
  };

  
  const changePage = (newPage: string) => {
    setPage(newPage);

    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    setMessage("");
    setMessageType("");
    setShowPassword(false);
  };

  
  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username || !email || !password || !confirmPassword) {
      showMessage("Please complete all fields.", "error");
      return;
    }

    if (password.length < 6) {
      showMessage("Password must be at least 6 characters.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.", "error");
      return;
    }

    const existingUser = users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      showMessage("Email is already registered.", "error");
      return;
    }

    const newUser: User = {
      username,
      email,
      password,
    };

    setUsers((prevUsers) => [...prevUsers, newUser]);

    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    showMessage("Account created successfully! You can now login.", "success");
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      showMessage("Please enter your email and password.", "error");
      return;
    }

    const account = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password
    );

    if (account) {
      setLoggedInUser(account.username);
      setShowPopup(true);
      setMessage("");
    } else {
      showMessage("Invalid email or password.", "error");
    }
  };

  const handleForgotPassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      showMessage("Please complete all fields.", "error");
      return;
    }

    const accountIndex = users.findIndex(
      (user) => user.email.toLowerCase() === email.toLowerCase()
    );

    if (accountIndex === -1) {
      showMessage("Email address not found.", "error");
      return;
    }

    if (password.length < 6) {
      showMessage("Password must be at least 6 characters.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showMessage("Passwords do not match.", "error");
      return;
    }

    const updatedUsers = [...users];

    updatedUsers[accountIndex] = {
      ...updatedUsers[accountIndex],
      password: password,
    };

    setUsers(updatedUsers);

    setPassword("");
    setConfirmPassword("");

    showMessage("Password changed successfully! You can now login.", "success");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <div className="login-icon">🔐</div>

        
        {page === "login" && (
          <>
            <h1>Student log in!</h1>

            <p className="subtitle">
              Please login to your account
            </p>

            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Password</label>

                <div className="password-box">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />

                  <button
                    type="button"
                    className="show-btn"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <div className="login-options">
                <label className="remember">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button
                  type="button"
                  className="text-link"
                  onClick={() => changePage("forgot")}
                >
                  Forgot Password?
                </button>
              </div>

              <button type="submit" className="login-btn">
                Login
              </button>
            </form>

            <p className="register">
              Don't have an account?{" "}
              <button
                type="button"
                className="text-link"
                onClick={() => changePage("signup")}
              >
                Sign Up
              </button>
            </p>
          </>
        )}

        {page === "signup" && (
          <>
            <h1>Create Account</h1>

            <p className="subtitle">
              Register to get started
            </p>

            <form onSubmit={handleSignup}>
              <div className="input-group">
                <label>Username</label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Password</label>

                <input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Confirm Password</label>

                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="login-btn">
                Create Account
              </button>
            </form>

            <p className="register">
              Already have an account?{" "}
              <button
                type="button"
                className="text-link"
                onClick={() => changePage("login")}
              >
                Login
              </button>
            </p>
          </>
        )}

        
        {page === "forgot" && (
          <>
            <h1>Forgot Password?</h1>

            <p className="subtitle">
              Enter your registered email and create a new password.
            </p>

            <form onSubmit={handleForgotPassword}>
              <div className="input-group">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>New Password</label>

                <input
                  type="password"
                  placeholder="Enter your new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label>Confirm New Password</label>

                <input
                  type="password"
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="login-btn">
                Reset Password
              </button>
            </form>

            <p className="register">
              Remember your password?{" "}
              <button
                type="button"
                className="text-link"
                onClick={() => changePage("login")}
              >
                Back to Login
              </button>
            </p>
          </>
        )}

        {message && (
          <div className={`message ${messageType}`} role="status">
            {message}
          </div>
        )}

      </div>

    
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-icon">✓</div>

            <h2>Login Successful!</h2>

            <p>
              Welcome back, <strong>{loggedInUser}</strong>!
            </p>

            <p>
              You have successfully logged in to your account.
            </p>

            <button
              className="popup-btn"
              onClick={() => setShowPopup(false)}
            >
              Continue
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
