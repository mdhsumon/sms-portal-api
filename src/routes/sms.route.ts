import { Router } from "express"
import SmsController from "../controllers/sms.controller"

export default class SmsRoute {
    
    router = Router()
    path = "/sms"
    
    private smsController = new SmsController

    constructor() {
        this.initializeRoutes()
    }

    private initializeRoutes() {
        this.router.post(`${this.path}/send`, this.smsController.sendSms)
        this.router.get(`${this.path}`, this.smsController.getSms)
        this.router.get(`${this.path}/:id`, this.smsController.getSmsById)
        this.router.get(`${this.path}/find/:receiver`, this.smsController.getSmsByReceiver)
    }
}