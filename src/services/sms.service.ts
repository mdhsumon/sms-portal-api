import { spawn } from "child_process"
import SmsInterface from '../interfaces/sms.interface'
import { SmsStatus } from "../enums/sms.status"
import prisma from "../prisma"
import Helper from "../helpers/general.helper"

export default class SmsService {

    sendSms = async (body: SmsInterface): Promise<any> => {
        try {
            const phone = body.phone
            const message = body.message
            const unicode = body.unicode || false

            return new Promise((resolve, reject) => {
                const args = ['gammu', '--sendsms', 'TEXT', phone]

                if (unicode) {
                    args.push('-unicode', '-textutf8', message)
                }

                const child = spawn('sudo', args, {
                    stdio: ['pipe', 'pipe', 'pipe'],
                    timeout: 30000
                })

                let stdout = ''
                let stderr = ''

                child.stdout.on('data', (data) => {
                    stdout += data.toString()
                })

                child.stderr.on('data', (data) => {
                    stderr += data.toString()
                })

                child.on('error', (error) => {
                    reject(new Error(`SMS sending failed: ${error.message}`))
                })

                child.on('close', async (code) => {
                    if (code !== 0) {
                        reject(new Error(`SMS sending failed: ${stderr || stdout}`))
                        return
                    }

                    // Check if SMS was sent successfully
                    if (stdout.includes('OK') || stdout.includes('sent') || stdout.toLowerCase().includes('message sent')) {
                        const data: any = {
                            sender: "+8801727991170",
                            receiver: phone,
                            message: message,
                            unicode: unicode,
                            status: SmsStatus.Sent
                        }
                        await prisma.sms.create({ data })
                        resolve({
                            success: true,
                            phone: phone,
                            message: message,
                            timestamp: new Date().toISOString(),
                            status: 'sent',
                            output: stdout.trim()
                        })
                    }
                    else {
                        resolve({
                            success: true,
                            phone: phone,
                            message: message,
                            timestamp: new Date().toISOString(),
                            status: 'queued',
                            output: stdout.trim(),
                            warning: 'SMS queued but delivery confirmation not received'
                        })
                    }
                })

                // For non-unicode messages, write to stdin as before
                if (!unicode) {
                    child.stdin.write(message, 'utf8')
                    child.stdin.end()
                }
                else {
                    child.stdin.end()
                }
            })
        }
        catch (error: any) {
            throw error
        }
    }

    findSms = async (query?: any): Promise<any | undefined> => {
        try {
            const maxPerPage = 100
            const reqQuery: any = { page: 1, perPage: 20 } // Default response query
            const condition: any = {}
            if (!Helper.isObjectEmpty(query)) {
                for (const key in query) {
                    if (key === "page" && Helper.isPositiveNumber(reqQuery[key])) {
                        query.page = Number(reqQuery[key])
                    }
                    if (key === "perPage" && Helper.isPositiveNumber(reqQuery[key]) && Number(reqQuery[key]) <= maxPerPage) {
                        query.perPage = Number(reqQuery[key])
                    }
                    if (key === "status" && Helper.isPositiveNumber(query[key])) {
                        condition.status = Number(query[key])
                    }
                }
            }
            return await prisma.sms.findMany({
                where: condition,
                skip: (reqQuery.page - 1) * reqQuery.perPage,
                orderBy: { createdAt: "desc" },
                take: query.perPage,
            })
        }
        catch (error: any) {
            throw error
        }
    }

    findSmsById = async (id: number): Promise<any | null> => {
        try {
            return await prisma.sms.findUnique({ where: { id } })
        }
        catch (error: any) {
            throw error
        }
    }

    findSmsByReceiver = async (receiver: string): Promise<any | null> => {
        try {
            return await prisma.sms.findMany({ where: { receiver } })
        }
        catch (error: any) {
            throw error
        }
    }
}