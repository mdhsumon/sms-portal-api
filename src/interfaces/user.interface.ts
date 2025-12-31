import CommonInterface from "./common.interface"

export default interface UserInterface extends CommonInterface {
    name: string
    email: string
    phone: string
    username: string
    password: string
    photo: string
}