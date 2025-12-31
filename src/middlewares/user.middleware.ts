import { Request, Response,  NextFunction } from "express"
import ResponseHelper from "../helpers/http.response.helper"
import UserInterface from "../interfaces/user.interface"
import UserLoginInterface from "../interfaces/user.login.interface"
import { HttpStatusCode } from "../enums/http.status.code"
import Helper from "../helpers/general.helper"

export default class UserMiddleware {

    verifyFormData = (req: Request, res: Response, next: NextFunction) => {
        const body: UserInterface = req.body
        const checkRequired = (
            body.name &&
            body.phone &&
            body.email &&
            body.username
        )
        if(!checkRequired) {
            ResponseHelper.resError(res, HttpStatusCode.BadRequest, "Required field(s) missing.")
        }
        else if(!Helper.isValidPhone(body.phone) || !Helper.isValidEmail(body.email)) {
            ResponseHelper.resError(res, HttpStatusCode.UnprocessableEntity, "Invalid phone or email.")
        }
        else if(!Helper.isValidUsername(body.username)) {
            ResponseHelper.resError(res, HttpStatusCode.UnprocessableEntity, "The username can only have a-z or 0-9 and the first character a-z.")
        }
        else next()
    }

    verifyLoginData = (req: Request, res: Response, next: NextFunction) => {
        const body: UserLoginInterface = req.body
        const checkRequired = (
            body.userId &&
            body.password
        )
        if(!checkRequired) {
            ResponseHelper.resError(res, HttpStatusCode.BadRequest, "Required field(s) missing.")
        }
        else if(!Helper.isValidPhone(body.userId) || !Helper.isValidEmail(body.userId)) {
            ResponseHelper.resError(res, HttpStatusCode.UnprocessableEntity, "Invalid phone or email.")
        }
        else if(!Helper.isValidPassword(body.password)) {
            ResponseHelper.resError(res, HttpStatusCode.UnprocessableEntity, "The password must be a minimum of 8 characters and have no white spaces.")
        }
        else next()
    }
}