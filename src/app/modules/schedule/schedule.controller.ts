
import pick from "../../helper/pick";
import catchAsync from "../../shared/catchAsync";
import { prisma } from "../../shared/prisma";
import sendResponse from "../../shared/sendResponse";
import { IJWTPayload } from "../../types/common";
import { ScheduleService } from "./schedule.servie";
import { Request, Response } from "express";

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
    const result = await ScheduleService.insertIntoDB(req.body);
    

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Schedule created successfully!",
        data: result
    })
});


const schedulesForDoctor = catchAsync(async (req: Request & { user?: IJWTPayload }, res: Response) => {
    const options = pick(req.query, ["page", "limit", "sortBy", "sortOrder"]);
    const fillters = pick(req.query, ["startDateTime", "endDateTime"])

    const user = req.user;
    const result = await ScheduleService.schedulesForDoctor(user as IJWTPayload, fillters, options);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Schedule fetched successfully!",
        meta: result.meta,
        data: result.data
    })
})
const deleteScheduleFromDB = catchAsync(async (req: Request, res: Response) => {
    
    const result = await ScheduleService.deleteScheduleFromDB(req.params.id) 

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Schedule delete successfully!",
        data: result
    })
})



export const ScheduleController = {
    insertIntoDB,
    schedulesForDoctor,
    deleteScheduleFromDB
   
}