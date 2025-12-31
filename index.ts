import App from "./src/app"
import SmsRoute from "./src/routes/sms.route"
import UserRoute from "./src/routes/user.route"

// App starts initialization
const startServer = async () => {
    try {
        const app = new App([
            new SmsRoute(),
            new UserRoute()
        ])
        await app.listen()
    }
    catch (error) {
        console.error("Failed to start server:", error)
        process.exit(1)
    }
}

startServer()