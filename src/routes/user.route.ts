import { Router } from "express"
import UserController from "../controllers/user.controller"
import UserMiddleware from "../middlewares/user.middleware"

export default class UserRoute {
    
    router = Router()
    path = "/users"
    
    private userController = new UserController
    private userMiddleware = new UserMiddleware

    constructor() {
        this.initializeRoutes()
    }

    private initializeRoutes() {
        this.router.post(this.path, this.userMiddleware.verifyFormData, this.userController.createUser)
        this.router.post(`${this.path}/login`, this.userMiddleware.verifyLoginData, this.userController.userLogin)
        this.router.get(this.path, this.userController.getUsers)
        this.router.get(`${this.path}/:id`, this.userController.getUserById)
        this.router.put(`${this.path}/:id`, this.userController.updateUserById)
        this.router.delete(`${this.path}/:id`, this.userController.deleteUserById)
    }
}