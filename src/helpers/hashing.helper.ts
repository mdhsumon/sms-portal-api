import bcrypt from "bcrypt"

export default class Hashing {
    private static readonly defaultSaltRounds = 10
    /**
     * Create a hash from plain text
     * @param text Plain text to hash
     * @param saltRounds Number of salt rounds (default: 10)
     * @returns Hashed string
     */
    static async createHash(text: string, saltRounds: number = this.defaultSaltRounds): Promise<string> {
        return bcrypt.hash(text, saltRounds)
    }

    /**
     * Compare plain text with a hash
     * @param text Plain text to compare
     * @param hash Hashed string to compare against
     * @returns True if match, false otherwise
     */
    static async compareHash(text: string, hash: string): Promise<boolean> {
        return bcrypt.compare(text, hash)
    }
}