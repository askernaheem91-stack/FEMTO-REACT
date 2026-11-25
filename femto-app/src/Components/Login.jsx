
import React, { useState } from "react";

function Login() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [Password, setPassword] = useState("");
    const [ConfirmPassword, setConfirmPassword] = useState("");
    const [user, setUser] = useState(null);

    function handleSubmit(e) {

        e.preventDefault();

        if (name === "") {
            alert("Enter your name");
        }
        else if (!email.includes("@")) {
            alert("Enter a valid email");
        }
        else if (age === "" || Number(age) < 18) {
            alert("Age must be 18 or above");
        }
        else if (Password.length < 6) {
            alert("Password must contain at least 6 characters");
        }
        else if (Password !== ConfirmPassword) {
            alert("Passwords do not match");
        }
        else {

            setUser({
                name: name,
                age: age,
                email: email
            });

        }
    }

    return (
        <div>

            <h2>ASNA TECH LOGIN FORM</h2>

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
                    type="number"
                    placeholder="Enter Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={Password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={ConfirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <br /><br />

                <button type="submit">Register</button>

            </form>

            {
                user && (
                    <div>

                        <h2>REGISTRATION SUCCESSFUL</h2>

                        <h3>User Details</h3>

                        <p>Name: {user.name}</p>
                        <p>Age: {user.age}</p>
                        <p>Email: {user.email}</p>

                    </div>
                )
            }

        </div>
    );
}

export default Login;
