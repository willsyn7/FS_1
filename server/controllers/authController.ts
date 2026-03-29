import { NextFunction, Request, Response } from 'express'
import jwt from 'jsonwebtoken';
import {pool} from '../models/MessageModel';


userController.login = async (req,res,next) => {
    try{
        const {id} = req.body;
        if(pool.query)
        pool.query(
            `Select `
        )
        
        const payload : payLoad = {userId : id };
        const token = jwt.sign({
            userID : id},`Secret`,{
            expiresIn : "1h",
        })
    res.cookie("token", token,{httpOnly: true});

    res.json({message : `Logged In`});
        
      
    }catch(error){
        console.log(error);
        return next({
            log : `Erorr 500`,
            status : 500,
            Message : `Error While Login, in login Controller`
        })


    }
}






export default authController