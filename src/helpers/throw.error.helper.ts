export default class ThrowError extends Error {
    code: number
    success: boolean = false
    
    constructor(code: number, message: string) {
        super(message)
        this.name = 'ThrowError'
        this.code = code
        this.message = message

        Object.setPrototypeOf(this, ThrowError.prototype)
    }
}