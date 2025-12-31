import { Request, Response } from "express"
import UserService from "../services/user.service"
import ResponseHelper from "../helpers/http.response.helper"
import { HttpStatusCode } from "../enums/http.status.code"
import HandleError from "../helpers/handle.error.helper"

export default class UserController {

    private userService = new UserService

    createUser = async (req: Request, res: Response): Promise<void> => {
        try {
            const newUser = await this.userService.createUser(req.body)
            if(newUser) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, newUser, "User registration successful!")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.Forbidden, null, "Not created")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    userLogin = async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await this.userService.doUserLogin(req.body)
            if(result) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, result, "Login successful!")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.Unauthorized, null, "Login failed.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    getUsers = async (req: Request, res: Response): Promise<void> => {
        try {
            const users = await this.userService.findUsers()
            if(users) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, users[0], "User list.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotFound, null, "No user found.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    getUserById = async (req: Request, res: Response): Promise<void> => {
        try {
            const user = await this.userService.findUserById(Number(req.params.id))
            if(user) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, user, "User found.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotFound, null, "User not found.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    updateUserById = async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await this.userService.updateUserById(Number(req.params.id), req.body)
            if(result) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, null, "The user has been updated.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotModified, null, "Updating failed.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    deleteUserById = async (req: Request, res: Response): Promise<void> => {
        try {
            const user = await this.userService.deleteUserById(Number(req.params.id))
            if(user) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, null, "The user has been deleted.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotFound, null, "Not deleted.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }
}