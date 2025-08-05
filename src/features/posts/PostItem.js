import React from "react";
import './PostItem.css';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';

const PostItem = ({ post, expandedPostId }) => {
  const isExpanded = post.id === expandedPostId; // Check if this post is expanded

  return (
    <Link to={`/post/${post.id}`} className="post-link">
      <motion.div
        className="post"
        initial={{ x: -100, opacity: 0, height: 100 }}
        animate={{
          x: 0,
          opacity: 1,
          height: isExpanded ? 'auto' : 100,
          width: isExpanded ? '100%' : '90%',
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div className="vote-bar">
          <button>⬆️</button>
          <span>{post.ups}</span>
          <button>⬇️</button>
        </div>

        <div className="post-content">
          <p className="subreddit">r/{post.subreddit}</p>
          <h3 className="title">{post.title}</h3>

          {post.thumbnail?.startsWith('http') && (
            <img src={post.thumbnail} alt="" className="thumbnail" />
          )}

          {isExpanded && (
            <>
              <p className="author">Posted by u/{post.author}</p>
              {/* You can also add post.selftext, comments, etc. here */}
            </>
          )}
        </div>
      </motion.div>
    </Link>
  );
};

export default PostItem;
