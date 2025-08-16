import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { Todo } from "../models/todo.model.js";

export const createTodo = asyncHandler( async(req,res,next) => {
    const { description, due_date } = req.body;

    if(!description){
        return next(new ApiError(400, "Description is required"))
    }

    // Validate due_date if provided
    let validatedDueDate = null;
    if(due_date){
        const parsedDate = new Date(due_date);
        if(isNaN(parsedDate.getTime())){
            return next(new ApiError(400, "Invalid due_date format. Please provide a valid date."))
        }
        validatedDueDate = parsedDate;
    }

    const todo = await Todo.create({
        description,
        user_id: req.user._id,
        due_date: validatedDueDate
    })

    res.status(201).json(
        new ApiResponse(201, todo, "Todo created successfully")
    )
})

export const getTodosByUserId = asyncHandler( async(req,res,next) => {
    const todos = await Todo.find({ user_id: req.user._id }).sort({ created_at: -1 })

    res.status(200).json(
        new ApiResponse(200, todos, "Todos fetched successfully")
    )
})

export const getTodoById = asyncHandler( async(req,res,next) => {
    const { id } = req.params;
    const todo = await Todo.findById(id)
    
    if(!todo){
        return next(new ApiError(404, "Todo not found"))
    }
    
    res.status(200).json(
        new ApiResponse(200, todo, "Todo fetched successfully")
    )
})  

export const updateTodo = asyncHandler( async(req,res,next) => {
    const { id } = req.params;
    const { description, due_date, status } = req.body;

    const todo = await Todo.findById(id)

    if(!todo){
        return next(new ApiError(404, "Todo not found"))
    }

    const updatedTodo = await Todo.findByIdAndUpdate(id, { 
        description : description || todo.description, 
        due_date : due_date || todo.due_date, 
        status : status || todo.status 
    }, { new: true , runValidators: true })

    res.status(200).json(
        new ApiResponse(200, updatedTodo, "Todo updated successfully")
    )
})

export const deleteTodo = asyncHandler( async(req,res,next) => {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id)

    if(!todo){
        return next(new ApiError(404, "Todo not found"))
    }

    res.status(200).json(
        new ApiResponse(200, {}, "Todo deleted successfully")
    )
})

export const getAllTodos = asyncHandler( async(req,res,next) => {
    const todos = await Todo.find().sort({ created_at: -1 }).populate("user_id", "name")

    res.status(200).json(
        new ApiResponse(200, todos, "Todos fetched successfully")
    )
})