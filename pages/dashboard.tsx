import "./dashboard.css";

export function Head({ title }: { title: string }) {
    return (
        <>
            <title>{title}</title>
            <link rel="stylesheet" href="./global.css" type="text/css" />
        </>
    )   
}

export default function DashboardPage({ title }: { title: string }) {
    async function logout() {
        window.location.href = "/";
    }
    //mock data
    const users = [
        { id: 1, name: "Alice Johnson", role: "Admin", lastLogin: "2025-08-01" },
        { id: 2, name: "Bob Smith", role: "Editor", lastLogin: "2025-08-07" },
        { id: 3, name: "Charlie Davis", role: "Viewer", lastLogin: "2025-08-05" },
    ];

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-content">
                    <h2>My App</h2>
                    <nav>
                        <a href="#">Dashboard</a>
                        <a href="#">Users</a>
                        <a href="#">Settings</a>
                    </nav>
                </div>
                <button onClick={logout} className="logout-btn">Logout</button>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="topbar">
                    <h1>{title}</h1>
                </header>

                <section className="content-section">
                    <h2>Users</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Last Login</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.role}</td>
                                    <td>{user.lastLogin}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
}
