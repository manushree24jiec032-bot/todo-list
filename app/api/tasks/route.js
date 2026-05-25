import {connectDB} from '../../../lib/db'
import Task from "../../../model/task"
export async function GET() {
  console.log("connected to db")
  await connectDB();
  const tasks = await Task.find().sort({ createdAt: -1 });
  return Response.json(tasks);
}

export async function POST(req) {
  const { text } = await req.json();

  if (!text) {
    return Response.json({ error: "Text required" }, { status: 400 });
  }

  await connectDB();
  const task = await Task.create({ text });

  return Response.json(task);
}
  
export async function PATCH(req) {
  const { id, text } = await req.json();
  
  await connectDB(); 
  
  const updatedTask = await Task.findByIdAndUpdate(id, { text }, { new: true });
  return Response.json(updatedTask);
}

export async function DELETE(req) {
  const { id } = await req.json();
  
  await connectDB(); 
  
  const dletedTask = await Task.findByIdAndDelete(id);
  return Response.json({ message: "task deleted", dletedTask });
}

//import { NextResponse } from "next/server";

export async function PUT(req) {
  try {
    const { id, text } = await req.json();

    if (!id || !text) {
      return Response.json({ message: "Missing required fields" }, { status: 400 });
    }

  
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { text: text },
      { new: true } 
    );

    if (!updatedTask) {
      return Response.json({ message: "Task not found" }, { status: 404 });
    }

    return Response.json(updatedTask, { status: 200 });

  } catch (message) {
    console.error("Database update error:", message);
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
