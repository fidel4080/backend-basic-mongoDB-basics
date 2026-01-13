import User from "../models/user.model.js";

const registerUser = async (req, res)=> {

    try {
        const {username, password, email} = req.body;

        //basic validation
        if(!username || !password || !email){
            return res.status(400).json({message: 'All fields must be filled!!'})
        }

        //check if user already exists
        const existing = await User.findOne({email: email.toLowerCase()});
        if(existing){
            return res.status(400).json({message: 'User already exists'});
        }

        //create user
        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
        })
        res.status(201).json({
            message: 'User created successfuly',
            user: {id: user._id, email: user.email, username: user.username}
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            Error: `${error.message}`
        })
    }
}


const loggingInUser = async (req, res)=> {

    try {
        
        //checking if user already exists
        const {email, password} = req.body;

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if(!user){

            return res.status(400).json({message: 'User not found'});
        }

        //compare password
        const isMatch = await user.comparePasswords(password);
        if(!isMatch){
            return res.status(400).json({
                message: 'Invalid Credentials'
            })
        }

        res.status(200).json({
            message: 'User Logged In',
            userData: {
                username: user.username,
                email: user.email,
                ID: user._id
            }
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "internal Server error"
        })
    }
}

const logoutUser = async (req, res)=> {

    try {
        const { email } = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({
                message: 'User not found!!!'
            })
        }

        res.status(200).json({
            message: 'User logged out successfully'
        })
    } catch (error) {
        res.status(500).json({
            message: 'Internal server error',
            error
        })
    }
    
}

export{
    registerUser,
    loggingInUser,
    logoutUser
};