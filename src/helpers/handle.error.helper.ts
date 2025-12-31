import {
    PrismaClientKnownRequestError,
    PrismaClientUnknownRequestError,
    PrismaClientRustPanicError,
    PrismaClientInitializationError
} from '@prisma/client/runtime/library'
import { Response } from 'express'
import { HttpStatusCode } from '../enums/http.status.code'
import ResponseHelper from './http.response.helper'
import throwError from './throw.error.helper'

export default class HandleError {
    /**
     * General database error handling for Prisma
     * P2002 - Unique constraint violation
     * P2025 - Record not found
     * P2003 - Foreign key constraint violation
     * P2026 - Foreign key constraint violation in transaction
     */
    static handleAndRespond = (error: any, res: Response) => {
        // Check for custom ThrowError first
        if (throwError) {
            return ResponseHelper.resError(res, error.code, error.message)
        }

        // Handle Prisma client known errors
        if (error instanceof PrismaClientKnownRequestError) {
            const message = error.message || 'Prisma error.'
            switch (error.code) {
                case 'P2002': // Unique constraint violation (duplicate key)
                    return ResponseHelper.resError(res, HttpStatusCode.Conflict, message)
                case 'P2025': // Record not found
                    return ResponseHelper.resError(res, HttpStatusCode.NotFound, message)
                case 'P2003': // Foreign key constraint violation
                case 'P2026': // Foreign key constraint violation in transaction
                    return ResponseHelper.resError(res, HttpStatusCode.Conflict, message)
                case 'P2021': // Foreign key constraint violation (invalid record reference)
                    return ResponseHelper.resError(res, HttpStatusCode.BadRequest, message)
                default:
                    return ResponseHelper.resError(res, HttpStatusCode.InternalServerError, 'Database query failed.')
            }
        }

        // Handle Prisma unknown request errors
        if (error instanceof PrismaClientUnknownRequestError) {
            return ResponseHelper.resError(res, HttpStatusCode.InternalServerError, 'Unknown error occurred during database request.')
        }

        // Handle Prisma Rust panic error
        if (error instanceof PrismaClientRustPanicError) {
            return ResponseHelper.resError(res, HttpStatusCode.InternalServerError, 'Prisma engine encountered a critical error.')
        }

        // Handle Prisma initialization error
        if (error instanceof PrismaClientInitializationError) {
            return ResponseHelper.resError(res, HttpStatusCode.InternalServerError, 'Prisma Client initialization failed.')
        }

        // Handle Prisma validation errors (these come as regular Error objects)
        if (error.name === 'PrismaClientValidationError' || error.message?.includes('Invalid')) {
            const message = 'Prisma validation errors.'
            return ResponseHelper.resError(res, HttpStatusCode.BadRequest, error.message || 'Prisma query validation failed.')
        }

        // Handle generic errors
        const message = error.message || 'Something went wrong.'
        return ResponseHelper.resError(res, HttpStatusCode.InternalServerError, message)
    }
}