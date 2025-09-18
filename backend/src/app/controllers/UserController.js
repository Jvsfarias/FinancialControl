import UserService from "../services/UserService.js";

class UserController {
    async createUser(req, res) {
        try{
            const user = await UserService.createUser(req.body);
            res.status(201).json(user)
        } catch (err){
            res.status(400).json({error: err.message})
        }
    }

    
    async getAllUsers(req, res) {
        try{
            const users = await UserService.getAllUsers();
            res.status(200).json(users);
        } catch (err){
            res.status(400).json({error: err.message});
        }
    }
}

export default new UserController();