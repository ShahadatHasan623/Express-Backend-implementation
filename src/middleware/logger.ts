import type { NextFunction, Request, Response } from "express";


export const logger =(req:Request,res:Response,next:NextFunction)=>{
    console.log(`url: ${req.url}, method: ${req.method}, ${new Date().toLocaleString()}`);
    next()
}