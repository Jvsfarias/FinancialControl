import { PrismaClient } from "../../generated/prisma/index.js";
const prisma = new PrismaClient();

class ExpenseService{
    async createExpense(data){
        return await prisma.expenses.create({
            data: {
                name: data.name,
                value: data.value, 
                description: data.description,
                date: data && data.date != null ? data.date : null,
                user: {
                    connect: {id : 4}
                }
            }
        })
    }


    async deleteExpense(idExpense){
        return await prisma.expenses.delete({
            where: {
                id: Number(idExpense)
            }
        })
    }
}

export default new ExpenseService();