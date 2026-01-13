import express from "express";
import { createPost, getPosts, updatePosts, deletePost } from "../controllers/post.controller.js";
const router = express.Router();

router.route('/create').post(createPost);
router.route('/get').get(getPosts);
router.route('/update/:id').patch(updatePosts);
router.route('/delete/:id').delete(deletePost);


export default router;
