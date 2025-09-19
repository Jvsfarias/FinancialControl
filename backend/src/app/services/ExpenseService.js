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
                    connect: {id : data.userId}
                }
            }
        })
    }

    async getUserExpenses(userId){
        return await prisma.expenses.findMany({
            where: {
                user: {
                    connect: {id: userId}
                }
            }
        })
    }
    
    async updateExpense(data){
        return await prisma.user.update({
            where:{
                id: data.expenseId
            },
            data: {
                name: data.name,
                value: data.value, 
                description: data.description,
                date: data && data.date != null ? data.date : null,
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