import ExpenseService from "../services/ExpenseService.js";

class ExpenseController{
    async createExpense(req, res){
        try{
            const expense = await ExpenseService.createExpense(req.body);
            res.status(201).json(expense);
        } catch (err) {
            res.status(400).json({error: err.message})
        }
    }


    async getUserExpenses(req, res){
        try{
            const { userId } = req.params;
            const expenses = await ExpenseService.getUserExpenses(userId);
            res.status(201).json(expenses)
        } catch(err) {
            res.status(400).json({error: err.message})
        }
    }


    async updateExpense(req, res){
        try{
            const expense = await ExpenseService.updateExpense(req.body);
            return res.status(201).json(expense);
        } catch (err) {
            res.status(400).json({error: err.message})
        }
    }


    async deleteExpense(req, res){
        try{
            const { id } = req.params;
            const expense = await ExpenseService.deleteExpense(id);
            res.status(200).json(expense)
        } catch (err) {
            res.status(400).json({error: err.message})
        }
    }
}

export default new ExpenseController();