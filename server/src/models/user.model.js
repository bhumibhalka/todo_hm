import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type:String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please use a valid email"],
    required: true,
  },
  password:{
    type: String,
    minlength: [8, 'Password must contain at least 8 characters'],
    maxlength: [60, 'Password cannot contain more than 60 characters'],
    // required: true,
    select: false,
  },
  avatar: {
  public_id: {type: String, default: ""},
  url: {type:String, default: ""},
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  todos: [{
    type:mongoose.Schema.Types.ObjectId,
    ref: "Todo",
  }],
  todoCount: {
    type:Number,
    default: 0,
  },
},{timestamps: true})

userSchema.pre("save", async function() {
  if(!this.isModified("password")) return;

   this.password = await bcrypt.hash(this.password, 10);
})

userSchema.methods.comparePassword = async function (password) {
   return await bcrypt.compare(password, this.password)
}

// userSchema.methods.generateToken = 

const User = mongoose.model('User', userSchema)
export default User;