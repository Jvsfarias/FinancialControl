import { PrismaClient } from "../../generated/prisma/index.js";
const prisma = new PrismaClient();

class UserService {
    async createUser(data){
        return await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password
            }
        })
    }


    async getAllUsers(){
        return await prisma.user.findMany();
    }
}

export default new UserService();