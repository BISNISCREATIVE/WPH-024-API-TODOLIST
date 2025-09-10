import { Request, Response } from 'express';
import { Todo } from '../types';
import { todos } from '../data'; // Assuming you have a data source for todos

export class TodosController {
    public getTodos(req: Request, res: Response): void {
        res.json(todos);
    }

    public addTodo(req: Request, res: Response): void {
        const newTodo: Todo = req.body;
        todos.push(newTodo);
        res.status(201).json(newTodo);
    }

    public updateTodo(req: Request, res: Response): void {
        const { id } = req.params;
        const updatedTodo: Todo = req.body;
        const index = todos.findIndex((todo: Todo) => todo.id === id);

        if (index !== -1) {
            todos[index] = { ...todos[index], ...updatedTodo };
            res.json(todos[index]);
        } else {
            res.status(404).json({ message: 'Todo not found' });
        }
    }

    public deleteTodo(req: Request, res: Response): void {
        const { id } = req.params;
        const index = todos.findIndex((todo: Todo) => todo.id === id);

        if (index !== -1) {
            todos.splice(index, 1);
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Todo not found' });
        }
    }
}