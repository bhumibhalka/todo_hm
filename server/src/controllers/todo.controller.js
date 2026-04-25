import { asyncHandler } from "../middlewares/asyncHandler.middleware.js";
import ErrorHandler from "../middlewares/error.middleware.js";
import Todo from "../models/todo.model.js";
import User from "../models/user.model.js";

export const addTodo = asyncHandler(async(req,res,next)=>{
  const {text} = req.body;
  const userId = req.user._id;

  const user = await User.findByIdAndUpdate(userId, {$inc: {todoCount: 1}});
  if(!user){
    return next(new ErrorHandler('User not found!',404))
  }

  const todo = await Todo.create({
    user: userId,
    text,
  })

  res.status(201).json({
    success: true,
    todo
  })
})

export const markAsCompleted = asyncHandler(async(req,res,next) =>{ 
   const {id} = req.body;
   const userId = req.user._id;

   if(!id) {
    return next(new ErrorHandler('Todo ID is required', 400))
   }

   let todo
   
   if(req.user.role === "admin") {
    // admincan access any 
   todo = await Todo.findByIdAndUpdate(id)
   }else{
     // user only their own todos
     todo = await Todo.findOne({_id: id, user: userId}) 
   }

   if(!todo){
    return next(new ErrorHandler('Todo not found', 404))
   }

   const newStatus = !todo.isCompleted;

   todo.isCompleted = newStatus;
   todo.status = newStatus ? 'completed' : 'due';

   await todo.save()

  //  if(todo.user.toString() !== req.user._id.toString()){
  //   return next(new ErrorHandler('Unauthorized to mark Todo as completed',403))
  //  } 

   res.status(200).json({
    success: true,
    message: `Todo marked as ${todo.status}`,
    todo,
   })
    
})


export const fetchTodos = asyncHandler(async(req,res,next)=> {
  const user = req.user._id;

  const todos = await Todo.find({user: user}).sort({createdAt: -1});

  res.status(200).json({
    success: true,
    todos
  })
})

export const editTodo = asyncHandler(async(req,res,next)=> {
  const {id , text} = req.body;
  const userId = req.user._id;
 
  if(!id) { 
    return next(new ErrorHandler('Todo ID is required',400))
  }

  if(!text) {
    return next(new ErrorHandler('Todo text is required',400))
  }

  let todo

  //admin can delete any todo
   if(req.user.role === "admin") {
   todo = await Todo.findByIdAndUpdate(id, {$set: {text}}
    ,{new: true, runValidators: true}
   )
   }else{
    // user can only delete their own
   todo = await Todo.findOneAndUpdate({_id: id, user: userId}, {$set: {text}},
    {new: true, runValidators: true}
  )
   }



  if(!todo) { 
    return next(new ErrorHandler('Todo not found',404))
  }

  res.status(200).json({
    success: true,
    message : 'Todo updated successfully',
    todo
  })

})

export const deleteTodo = asyncHandler(async(req,res,next)=> {
  const {id} = req.params;
  const userId = req.user._id;

  if (req.user.role !== "admin") {
    return next(new ErrorHandler("Not authorized to delete todos", 403));
  }

  const todo = await Todo.findByIdAndDelete(id);
  if(!todo){
    return next(new ErrorHandler('Todo not found', 404))
  }

  res.status(200).json({
    success: true,
    message: 'Todo deleted successfully',
    data: id,
  })
})

export const allTodos = asyncHandler(async(req,res,next)=> {
  
  const todos = await Todo.find().sort({createdAt: -1});

  res.status(200).json({
    success: true,
    todos
  })
})
//delete and get use params for id for put and patch use body