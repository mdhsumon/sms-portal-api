export default class Helper {
    // Checking empty object
    /**
     * @param obj Any object
     * @returns Boolean (true/false)
    */
    static isObjectEmpty = (obj: object): boolean => Object.keys(obj).length ? false : true

    // Check password valid or not
    /**
     * @param obj Any object
     * @returns Boolean (true/false)
    */
    static hasAnyEmpty = (obj: Record<string, any>): boolean => {
        for (const key in obj) {
            const value = obj[key]
            if (typeof value === "string" && value.trim() === "") return true
            if (value == null) return true
        }
        return false
    }

    // Verify json string
    static isJsonString = (str: string): boolean => {
        try {
            JSON.parse(str)
        }
        catch (err) {
            return false
        }
        return true
    }

    // Generate random number for specific digits
    /**
     * @param digit Number of digit. Default is 6 digits.
     * @returns Return generated random number.
     */
    static randomNumber = (digit: number = 6): string => {
        let start = '1', multiplier = '9'
        for (let i = 1; i < digit; i++) {
            start += '0'
            multiplier += '0'
        }
        return String(Math.floor(Number(start) + Math.random() * Number(multiplier)))
    }

    // Check the number is positive or not
    /**
     * @param number Any number
     * @returns True if the number is positive integer, false otherwise
     */
    static isPositiveNumber = (number: any): Boolean => {
        if (!isNaN(number) && (number % 1) === 0) return true
        else return false
    }

    // Check the number is unique id or not
    /**
     * @param number Any number
     * @returns True if the ID is positive integer excluding 0, false otherwise
     */
    static isId = (number: any): boolean => {
        if (!isNaN(number) && (number % 1) === 0 && number > 0) return true
        else return false
    }

    // Check phone number
    /**
     * @param phone Any BD phone number
     * @returns True if the phone number is valid, false otherwise
     */
    static isPhoneNumber = (phone: string): boolean => {
        if (phone[0] === '0' || phone[0] === '+') return true
        else return false
    }

    // Check positive integer number like 0, 1, 2, 3... but not -1, 1.4, "1" ...
    /**
     * @param value Number value
     * @param skipZero Skip the 0 value when true, default is false.
     * @returns Boolean (true/false)
     */
    static isPositiveInteger = (value: any, skipZero: boolean = false): boolean => {
        const num = Number(value)
        return (
            Number.isInteger(num) && (skipZero ? num > 0 : num >= 0)
        )
    }

    // Convert any number to positive integer
    /**
     * @param number Any number
     * @param includeZero The number checking will include 0 if true
     * @returns Converted posivitive integer number or NaN
     */
    static toPositiveInteger = (number: any, includeZero: boolean = false): any => {
        const positiveNumber = Math.abs(Number(number))
        if (positiveNumber % 1 === 0 && positiveNumber !== 0) {
            return positiveNumber
        }
        else if (positiveNumber === 0 && includeZero) {
            return positiveNumber
        }
        else {
            return NaN
        }
    }

    // Checking time defference from current
    /**
     * @param time Any time string
     * @param unit 's' for second or 'm' for minute or 'h' for hour. Default is 'm'
     * @returns Time difference from now
     */
    static timeDifference = (time: Date | string, unit: string = 'm'): number => {
        const timeInSec = new Date(time).getTime() / 1000
        const currentTimeInSec = Date.now() / 1000
        const secDifference = Number(currentTimeInSec - timeInSec)
        switch (unit) {
            case 's': return Number(secDifference.toFixed(2))

            case 'm': return Number((secDifference / 60).toFixed(2))

            case 'h': return Number((secDifference / 3600).toFixed(2))

            default: return 0
        }
    }

    // Format phone number with country code
    /**
     * @param phone Any BD phone number
     * @returns Converted number like +8801XXXX..., also remove white spaces
    */
    static convertPhone = (phone: string) => {
        // Remove whitespace and invisible characters
        phone = phone.replace(/[^\+\d]/g, '')
        if (phone.startsWith('01')) return phone.replace(/^01/, '+8801')
        return phone
    }

    // Check phone valid or not
    /**
     * @param phone Any BD phone number
     * @returns Boolean (true/false)
    */
    static isValidPhone = (phone: string): string | false => {
        if (!phone) return false
        // Remove whitespace and invisible characters
        phone = phone.replace(/[^\+\d]/g, '')
        const localBD = /^01[3-9]\d{8}$/
        const intlBD = /^\+8801[3-9]\d{8}$/
        return localBD.test(phone) || intlBD.test(phone) ? phone : false
    }

    // Check email valid or not
    /**
     * @param email Email address
     * @returns Boolean (true/false)
    */
    static isValidEmail = (email: any): boolean => {
        if (!email) return false
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return emailRegex.test(email.trim())
    }

    // Check username valid or not
    /**
     * @param username username string
     * @returns Boolean (true/false)
    */
    static isValidUsername = (username: string): boolean => {
        if(!username) return false
        const regex = /^[a-z][a-z0-9]*$/
        return regex.test(username.trim())
    }

    // Check password valid or not
    /**
     * @param password Password string: Minimum 8 characters
     * @returns Boolean (true/false)
    */
    static isValidPassword = (password: string): boolean => {
        if (!password) return false
        const pattern = /^\S{8,}$/
        return pattern.test(password)
    }
}