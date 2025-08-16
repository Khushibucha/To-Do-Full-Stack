import { User } from "../models/user.model.js"
import { ApiResponse } from "./apiResponse.js"

export const sendToken = async(user, statusCode, res, message) => {
    const accessToken = user.generateAccessToken()

    const loggedInUser = await User.findById(user._id);
  
    return res
    .status(statusCode)
    .json(
        new ApiResponse(
            200, 
            {
                user:loggedInUser, accessToken
            },
            message
        )
    )

  };