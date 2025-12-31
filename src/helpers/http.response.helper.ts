import { Response } from "express"

export default class ResponseHelper {
    // Success response generator
    /**
     * @param res Response object
     * @param code Http response status code
     * @param data Json data
     * @param message Response message
     * @param payload Payload data
     */
    static resSuccess = (res: Response, code: number, data: Array<object> | object | null, message?: string, payload?: object): Object => (
        res.status(code).json({success: true, code, message, data, payload})
    )

    // Error response generator
    /**
     * @param res Response object
     * @param code Http response status code
     * @param error Error message
     * @param message Response message
     */
    static resError = (res: Response, code: number, error: Array<object> | object | string | null, message?: string): Object => (
        res.status(code).json({success: false, code, message, error})
    )
}