import { createServer } from "node:http";
import { dev } from "reactus";

async function develop() {
    const engine = dev({
        cwd: process.cwd(),
        basePath: "/",
        watchIgnore: [ '**/.build/**' ],
        clientRoute: '/client'
    });

    const server = createServer(async (req, res) => {
        //handles hmr and assets
        await engine.http(req, res);
        //if middleware was triggered
        if (res.headersSent) return;

        if (req.url === "/") {
            res.setHeader("Content-Type", "text/html");
            res.end(await engine.render("@/pages/login", { title: "Login" }));
            return;
        } else if (req.url === "/dashboard") {
            res.setHeader("Content-Type", "text/html");
            res.end(await engine.render("@/pages/dashboard", { title: "Dashboard" }));
            return;
        }
        res.end("404 Not Found");
    });

    server.listen(3000, () => {
        console.log("Server is running on http://localhost:3000");
        console.log("------------------------------------------");
    });
}

develop().catch(err => {
    console.log(err);
    process.exit(1);
});