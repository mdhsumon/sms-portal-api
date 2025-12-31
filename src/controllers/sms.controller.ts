import { Request, Response } from "express"
import SmsService from "../services/sms.service"
import { HttpStatusCode } from "../enums/http.status.code"
import ResponseHelper from "../helpers/http.response.helper"
import HandleError from "../helpers/handle.error.helper"
import Helper from "../helpers/general.helper"

export default class SmsController {

    private smsService = new SmsService

    sendSms = async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await this.smsService.sendSms(req.body)
            if(result) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, result, "SMS sent successfully!")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.Forbidden, null, "Not sent")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    getSms = async (req: Request, res: Response): Promise<void> => {
        try {
            const sms = await this.smsService.findSms(req.query)
            if(sms?.length) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, sms, "SMS records.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotFound, null, "No record found.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    getSmsById = async (req: Request, res: Response): Promise<void> => {
        try {
            const sms = await this.smsService.findSmsById(Number(req.params.id))
            if(sms) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, sms, "SMS record.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotFound, null, "No record found.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }

    getSmsByReceiver = async (req: Request, res: Response): Promise<void> => {
        try {
            const sms = await this.smsService.findSmsByReceiver(Helper.convertPhone(req.params.receiver))
            if(sms) {
                ResponseHelper.resSuccess(res, HttpStatusCode.OK, sms, "SMS records.")
            }
            else {
                ResponseHelper.resError(res, HttpStatusCode.NotFound, null, "No record found.")
            }
        }
        catch (error: any) {
            HandleError.handleAndRespond(error, res)
        }
    }
}