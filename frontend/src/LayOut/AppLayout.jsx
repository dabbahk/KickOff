import { Outlet, Link } from "react-router";

function AppLayout() {
    return (
        <div>
            <header>
                <h1>KickOff</h1>

                <nav>
                    <Link to="/">Home</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>KickOff - Football Information</p>
            </footer>
        </div>
    );
}

export default AppLayout;