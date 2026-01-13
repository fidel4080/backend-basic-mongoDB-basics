import Post from '../models/post.model.js';

// create post 
const createPost = async (req, res)=> {
    try {
        const {name, description, age} = req.body;

        if(!name || !description || !age){
            return res.status(400).json({
                message: 'All fields must be filled'
            });
        }

        const post = await Post.create({name, description, age})

        res.status(201).json({
            message: 'Post created successfully', post
        })
    } catch (error) {
        console.error("Create post error:", error.message);
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

//read all posts
const getPosts = async (req, res)=> {

    try {

        const Posts = await Post.find();
        res.status(200).json(Posts);

    } catch (error) {
        console.error("Get posts error:", error.message);
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

//update posts
const updatePosts = async (req, res)=> {

    try{
    //basic validation to check if the body is empty
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({
                message: "No data provided for update!!"
            });
        }

        const post = await Post.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            {new: true});

        //if no post was found
        if(!post){
            return res.status(404).json({
                message: 'Post not found!!'
            });
        }

        res.status(200).json({
            message: "Post updated successfully",
            post
        })

    }catch(error){
        console.error("Update post error:", error.message);
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

//delete a post
const deletePost = async (req, res)=> {
    try {
        
        const deleted = await Post.findByIdAndDelete(
            req.params.id
        );

        if(!deleted){
            return res.status(404).json({
                message: 'Post not found'
            });
        }

        res.status(200).json({
            message: 'Post deleted successfully!!'
        });
    } catch (error) {
        console.error("Delete post error:", error.message);
        res.status(500).json({
            message: "Internal server error"
        })
    }
}
export{
    createPost,
    getPosts,
    updatePosts,
    deletePost
}