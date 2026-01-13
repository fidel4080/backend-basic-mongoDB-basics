import mongoose, {Schema} from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new Schema(
    {
        username: {

            type: String,
            required: true,
            unique: true,
            lowercase: true,
            maxlength: 30,
            minlength: 2,
            trim: true,    

        },

        password: {

            type: String,
            required: true,
            minlength: 5,

        },

        email: {

            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,

        }
    },

    {
        timestamps: true,     // automatically adds createdAt and updatedAt
    }
)

//before saving any password we need to hash it
userSchema.pre("save", async function(){

    if(!this.isModified("password")){
        return;
    }   //if the passwword was not changed, skip hashing and continue saving

    this.password = await bcrypt.hash(this.password, 10);
})

//compare passwords
userSchema.methods.comparePasswords = async function(password){

    return await bcrypt.compare(password, this.password);
}

const User = mongoose.model("User", userSchema);

export default User;