
import { useState } from "react";

function Registration() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Store submitted details
    const [user, setUser] = useState(null);

    function handleSubmit(e) {
        e.preventDefault();

        if (name === "") {
            alert("Name is required");
        }
        else if (!email.includes("@")) {
            alert("Enter a valid email");
        }
        else if (password.length < 6) {
            alert("Password must contain at least 6 characters");
        }
        else if (password !== confirmPassword) {
            alert("Passwords do not match");
        }
        else {
            // Store form data
            setUser({
                name: name,
                email: email
            });
        }
    }

    return (
        <div>

            <h1>Registration Form</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">Register</button>

            </form>

            {/* Display submitted result */}

            {user && (
                <div>
                    <h2>Registration Successful!</h2>

                    <h3>User Details</h3>

                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>

                </div>
            )}

        </div>
    );
}

export default Registration;
