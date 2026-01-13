import mongoose, {Schema} from "mongoose";

const postSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        age: {
            type: Number,
            required: true,
            max: 150,
            min: 1
        }
    }, 

    {
        timestamps: true
    }
)

const Post = mongoose.model("Post", postSchema);

export default Post;