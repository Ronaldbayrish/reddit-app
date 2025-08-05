import React, { useEffect} from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPosts } from './postsSlice';
import PostItem from './PostItem';
import { motion } from 'framer-motion';
import { useState } from 'react';





function PostsList() {
    const [expandedPostId, setExpandedPostId] = useState(null);
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.posts.posts);
    const status = useSelector((state) => state.posts.status);

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchPosts());
        }
    }, [status, dispatch]);

    if (status === 'loading') return <p>Loading Posts...</p>;
    if (status === 'failed') return <p>Error loading posts.</p>;

    return (
        <motion.div
            className="posts-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {posts.map((post, index) => (  // Corrected here: passing the index directly
                <motion.div
                    key={post.id}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                        delay: 0.1 * index,  // Use the index directly here
                        duration: 0.5
                    }}
                     onClick={() => setExpandedPostId(post.id)} // Click event handler
                >
                    <PostItem post={post} expandedPostId={expandedPostId} />
                </motion.div>
            ))}
        </motion.div>
    );
}

export default PostsList;
