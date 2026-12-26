import type { Request, Response } from "express";
import * as userService from "./user.service";
export const createUser = async (req: Request, res: Response) => {
  const result = await userService.createUser(req.body);
  if (!result.ok) {
    res.status(409).json({
      success: false,
      message: result.error,
    });
  }
  res.status(201).json({
    success: true,
    message: "User Created Successfully",
    data: result.data,
  });
};

export const getAllUsers = async (_req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  res.status(200).json({
    success: true,
    message: "Users Retrived Successfullly",
    data: users,
  });
};

export const getUserById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const user = await userService.getUsersById(id);

  if (!user) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
    return;
  }
  res.status(200).json({
    success: true,
    message: "User Retrived Successfullly",
    data: user,
  });
};
