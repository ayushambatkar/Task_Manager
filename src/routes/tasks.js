import { Router } from 'express';
import taskController from '../controllers/taskController.js';
import auth from '../middleware/auth.js';

const router = Router('/tasks');
router.use(auth);

router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
