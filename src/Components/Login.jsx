import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import "../Css/Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser !== null) {
            if (email === storedUser.email && password === storedUser.password) {
                toast.success("Login Successful");
                setTimeout(() => {
                    navigate("/dashboard");
                }, 1500);
            } else {
                toast.error("Invalid Credentials");
            }
        } else {
            toast.error("User Not Found");
        }
    };

    return (
        <div className="login-container">
            
            <div className="login-left">
                <div className="overlay">
                    <h1 className="brand-logo">Skill Scanner AI</h1>
                    <p className="tagline">
                        Your Personal AI Interviewer
                    </p>

                    <p className="description">
                        Practice real-world interview questions, get instant AI feedback,
                        and improve your confidence before facing real interviews.
                    </p>

                    <ul className="features">
                        <li>AI-powered mock interviews</li>
                        <li>Instant performance analysis</li>
                        <li>Personalized improvement tips</li>
                    </ul>
                </div>
            </div>

            
            <div className="login-right">
                <h1>Skill Scanner AI</h1>
                <h2>Welcome Back</h2>
                <p className="login-subtext">
                    Login to continue your interview journey
                </p>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Enter Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Login</button>
                </form>

                <p className="footer-text">
                    Don't have an account?{" "}
                    <span
                        className="link-text"
                        onClick={() => navigate("/")}
                    >
                        Register
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Login;