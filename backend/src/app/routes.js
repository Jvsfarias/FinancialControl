import { Router } from "express";
import UserController from "./controllers/UserController.js";
import ExpenseController from "./controllers/ExpenseController.js";
const router = Router();


router.post('/user', UserController.createUser)
router.get('/users', UserController.getAllUsers)


router.post('/expense', ExpenseController.createExpense)
router.get('/expenses/:userId', ExpenseController.getUserExpenses)
router.put('/expense/:id',ExpenseController.updateExpense)
router.delete('/expense/:id', ExpenseController.deleteExpense)

export default router