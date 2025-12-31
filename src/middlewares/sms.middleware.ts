import { Request, Response,  NextFunction } from "express"
import { HttpStatusCode } from "../enums/http.status.code"
import ResponseHelper from "../helpers/http.response.helper"
import Helper from "../helpers/general.helper"

export default class AuthUserMiddleware {

    verifyPhoneOrEmail = (req: Request, res: Response, next: NextFunction) => {
        const body: any = req.body
        if(!body.phone || !Helper.isValidPhone(body.phone)) {
            ResponseHelper.resError(res, HttpStatusCode.UnprocessableEntity, "Invalid phone number.")
        }
        else next()
    }

    verifyOtpData = (req: Request, res: Response, next: NextFunction) => {
        const body: any = req.body
        const checkRequired = (
            body.phone &&
            body.otpCode
        )
        if(!checkRequired) {
            ResponseHelper.resError(res, HttpStatusCode.BadRequest, "Phone and otp (phone, otpCode) are required.")
        }
        else if(body.phone && !Helper.isValidPhone(body.phone)) {
            ResponseHelper.resError(res, HttpStatusCode.UnprocessableEntity, "Invalid phone number.")
        }
        else next()
    }
}