import "./login.css";
import LoginForm from "../components/LoginForm";

export function Head() {
    return (
        <>
            <title>Login</title>
            <link rel="stylesheet" type="text/css" href="/global.css" />
        </>
    )
}

export default function LoginPage() {
    return (
        <div className="login-page">
            <h1>Welcome back!</h1>
            <LoginForm />
        </div>
    )
}