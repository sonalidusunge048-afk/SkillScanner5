import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import "../Css/Register.css";

function Register() {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const handleRegister = () => {
        if (!user.email || !user.password) {
            toast.error("Please fill all fields");
            return;
        }

        localStorage.setItem("user", JSON.stringify(user));
        toast.success("User Registered Successfully");

        setTimeout(() => {
            navigate("/login");
        }, 1500);
    };

    return (
        <div className="register-container">

            
            <div className="register-left">
                <h2>Create Account</h2>
                <p className="subtext">
                    Start your AI-powered interview journey
                </p>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={user.email}
                    onChange={(e) =>
                        setUser({ ...user, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={user.password}
                    onChange={(e) =>
                        setUser({ ...user, password: e.target.value })
                    }
                />

                <button onClick={handleRegister}>Register</button>

                <p className="link">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")}>
                        Login
                    </span>
                </p>
            </div>

            
            <div className="register-right">
                <div className="content">
                    <h1>Skill Scanner AI</h1>
                    <p className="tagline">
                        Crack interviews with confidence
                    </p>

                    <p className="description">
                        Join thousands of learners using AI to simulate real
                        interviews, analyze answers, and improve performance.
                    </p>

                    <div className="highlight">
                        <p>Smart interview simulations</p>
                        <p>AI feedback in seconds</p>
                        <p>Track your growth</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Register;