import CommonInterface from "./common.interface"

export default interface UserLoginInterface extends CommonInterface {
    userId: string
    password: string
    rememberDevice?: boolean
}