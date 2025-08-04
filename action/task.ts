'use server';

import { db } from "@/lib/db";
// import { Task } from '@/types';


// Create a function to get all tasks
export async function getTasks() {
    const tasks = await db.task.findMany({
        orderBy: { createdAt: 'desc' },
    });
    return tasks;
}

export async function addTask(text: string) {
    if (text.trim() === '') return null;
    const newTask = await db.task.create({
        data: {
            text,
            isCompleted: false,
        },
    });
    return newTask;
}

export async function toggleTask(id: string) {
    const task = await db.task.findUnique({ where: { id } });
    if (!task) return null;
    const updatedTask = await db.task.update({
        where: { id },
        data: { isCompleted: !task.isCompleted },
    });
    return updatedTask;
}

export async function deleteTask(id: string) {
    const deletedTask = await db.task.delete({
        where: { id },
    });
    return deletedTask;
}

export async function clearCompleted() {
    const deleted = await db.task.deleteMany({
        where: { isCompleted: true },
    });
    return deleted;
}