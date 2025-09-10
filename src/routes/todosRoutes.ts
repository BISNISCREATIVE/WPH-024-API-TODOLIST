import { Router } from 'express';
import { TodosController } from '../controllers/todosController';
import { Express } from 'express';

const router = Router();
const todosController = new TodosController();

export const setTodosRoutes = (app: Express) => {
  app.use('/api/todos', router);

  router.get('/', todosController.getTodos.bind(todosController));
  router.post('/', todosController.addTodo.bind(todosController));
  router.put('/:id', todosController.updateTodo.bind(todosController));
  router.delete('/:id', todosController.deleteTodo.bind(todosController));
};
export default function (app: Express) {
  // tambahkan tipe pada app
  // ...existing code...
}
