import UserInterface from "../interfaces/user.interface"
import hashing from '../helpers/hashing.helper'
import { HttpStatusCode } from "../enums/http.status.code"
import ThrowError from "../helpers/throw.error.helper"
import prisma from "../prisma"
import Helper from "../helpers/general.helper"

export default class UserService {
        
    createUser = async (data: UserInterface): Promise<any> => {
        try {
            data.phone = Helper.convertPhone(data.phone)
            const user = await prisma.user.findUnique({
                where: { phone: data.phone }
            })
            if(user) {
                throw new ThrowError(HttpStatusCode.Conflict, "The phone/email is already registered.")
            }
            else {
                const generated = '12345678' // Generated password will be sent over phone
                data.password = await hashing.createHash(generated)
                const newUser = await prisma.user.create({ data })
                return {
                    id: newUser.id,
                    name: newUser.name,
                    phone: newUser.phone,
                    email: newUser.email,
                    username: newUser.username
                }
            }
        }
        catch (error: any) {
            throw error
        }
    }

    doUserLogin = async (body: any): Promise<any | null> => {
        try {
            // ...
        }
        catch (error: any) {
            throw error
        }
    }

    findUsers = async (): Promise<[any] | null> => {
        try {
            const users = await prisma.user.findMany({ omit: { password: true }})
            return [users]
        }
        catch (error: any) {
            throw error
        }
    }

    findUserById = async (id: number): Promise<any | null> => {
        try {
            const user = await prisma.user.findUnique({ where: { id }, omit: { password: true } })
            return user
        }
        catch (error: any) {
            throw error
        }
    }

    updateUserById = async (id: number, data: any) => {
        try {
            return await prisma.user.update({ where: { id }, data })
        }
        catch (error: any) {
            throw error
        }
    }

    deleteUserById = async (id: number) => {
        try {
            return await prisma.user.delete({ where: { id } })
        }
        catch (error: any) {
            throw error
        }
    }
}