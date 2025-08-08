import { FormEvent } from "react";
import "./LoginForm.css";

export default function LoginForm() {
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const formData = new FormData(form);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        console.log("Email:", email);
        console.log("Password:", password);

        window.location.href = '/dashboard';
    }

    return (
        <form onSubmit={(event) => handleSubmit(event)} className="login-form">
            <h2>Login</h2>
            <input 
                type="email" 
                name="email" 
                placeholder="Email" 
                required 
            />
            <input 
                type="password" 
                name="password" 
                placeholder="Password" 
                required 
            />
            <button type="submit">Login</button>
        </form>
    );
}
