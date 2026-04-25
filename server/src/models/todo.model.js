import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  text: {
    type: String,
    required: [true, 'Todo title is required'],
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  status: {
   type: String,
   enum: ['completed', 'due', 'overdue'],
   default: 'due',
  },
  // deadline: {
  //   type:Date,
  //    required: [true, 'Deadline is required'],
  // }
},{timestamps: true});

todoSchema.index({user: 1})
todoSchema.index({createdAt: -1})

const Todo = mongoose.model('Todo', todoSchema)
export default Todo;