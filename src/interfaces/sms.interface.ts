import CommonInterface from "./common.interface"

export default interface SmsInterface extends CommonInterface {
    phone: string
    message: string
    unicode: boolean
}