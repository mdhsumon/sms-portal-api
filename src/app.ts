import express, { NextFunction, Request, Response } from 'express'
import RouteInterface from './interfaces/route.interface'
import prisma from './prisma'

export default class App {

    public app: express.Application
    private port: number

    constructor(routes: RouteInterface[]) {
        this.app = express()
        this.port = Number(process.env.SERVER_PORT ?? 8080)

        this.initializeMiddlewares()
        this.initializeRoutes(routes)
    }

    public async listen() {
        try {
            await prisma.$connect()
            console.log('Database connected with Prisma')

            this.app.listen(this.port, () => {
                console.log(`Server running on port ${this.port}`)
            })
        } catch (error) {
            console.error('Failed to start server:', error)
            process.exit(1)
        }
    }

    private initializeMiddlewares() {
        this.app.use(express.json({ limit: '5mb' }))
        this.app.use(express.urlencoded({ extended: true, limit: '5mb' }))

        // Error handler middleware for invalid JSON
        this.app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
            if (err instanceof SyntaxError) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid JSON data provided.',
                    code: 400,
                })
            }
            next()
        })
    }

    private initializeRoutes(routes: RouteInterface[]) {
        routes.forEach(route => this.app.use(route.router))

        // Default route
        this.app.use((req, res) => {
            res.status(200).json({
                url: req.path,
                code: 200,
                message: 'Welcome to the SMS API!',
                success: true
            })
        })
    }

    // WARN! NEED TO APPLY
    public async stop() {
        await prisma.$disconnect()
        console.log('Prisma disconnected')
    }
}