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