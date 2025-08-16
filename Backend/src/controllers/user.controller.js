import { User } from "../models/user.model.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/apiResponse.js"
import { sendToken } from "../utils/sendToken.js"
import { Todo } from "../models/todo.model.js";

export const registerUser = asyncHandler( async(req,res,next) => {

    const { name, email, password } = req.body;

    if(!name || !email || !password){
        return next(new ApiError(400, "All fields are required"))
    }

    const userExist = await User.findOne({
        email
    })

    if(userExist){
        return next(new ApiError(400,"User already exist for this email"))
    }

    const user = await User.create({
        name,
        email,
        password
    })

    res.status(201).json(
        new ApiResponse(201, user, "User created successfully")
    )

})

export const loginUser = asyncHandler( async(req,res,next) => {
    const { email, password } = req.body;

    if(!email || !password){
        return next(new ApiError(400, "All fields are required"))
    }

    const user = await User.findOne({ email }).select("+password")

    if(!user){
        return next(new ApiError(400, "User not found"))
    }

    const isPasswordCorrect = await user.isPasswordCorrect(password)
    
    if(!isPasswordCorrect){
        return next(new ApiError(400, "Invalid password"))
    }

    await sendToken(user, 200, res, "User logged in successfully")
})  

export const logoutUser = asyncHandler( async(req,res,next) => {
    res.status(200).json(
        new ApiResponse(200, {}, "User logged out successfully")
    )
})

export const getCurrentUser = asyncHandler( async(req,res,next) => {
    res.status(200).json(
        new ApiResponse(200, req.user, "User fetched successfully")
    )
})

export const getAllUsers = asyncHandler( async(req,res,next) => {
    const users = await User.aggregate([
        {
            $lookup: {
                from: "todos",
                localField: "_id",
                foreignField: "user_id",
                as: "todos"
            }
        },
        {
            $addFields: {
                todoCount: { $size: "$todos" }
            }
        },
        {
            $project: {
                todos: 0,
                password: 0
            }
        }
    ]);

    res.status(200).json(
        new ApiResponse(200, users, "Users fetched successfully")
    )
})

export const deleteUser = asyncHandler( async(req,res,next) => {
    const { id } = req.params;
    const user = await User.findById(id)
    
    if(!user){
        return next(new ApiError(404, "User not found"))
    }
    
    if(id === req.user._id.toString()){
        return next(new ApiError(400, "You cannot delete yourself"))
    }

    await User.findByIdAndDelete(id)

    await Todo.deleteMany({
        user_id: id
    })

    res.status(200).json(
        new ApiResponse(200, {}, "User deleted successfully")
    )
})
