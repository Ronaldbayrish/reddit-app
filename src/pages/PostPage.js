import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import './PostPage.css';

function PostPage() {
  const { postId } = useParams();
  const [postData, setPostData] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`https://www.reddit.com/comments/${postId}.json`);
        if (!response.ok) throw new Error("Failed to fetch post data");

        const json = await response.json();
        setPostData(json[0].data.children[0].data);
        setComments(json[1].data.children.map(child => child.data));
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };

    fetchPost();
  }, [postId]);

  if (!postData) return <p>Loading post...</p>;

  return (
    <div className="post-page">
      <article>
        <h2>{postData.title}</h2>
        <p className="post-meta">
          Posted by u/{postData.author} in r/{postData.subreddit}
        </p>

        {postData.selftext && (
          <ReactMarkdown>{postData.selftext}</ReactMarkdown>
        )}

        {postData.url && postData.post_hint === 'image' && (
          <img src={postData.url} alt="" className="post-image" />
        )}

        <section>
          <h3>Comments:</h3>
          <ul>
            {comments.map(comment => (
              <li key={comment.id} className="comment">
                <p className="comment-author">u/{comment.author}</p>
                <ReactMarkdown>{comment.body}</ReactMarkdown>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}

export default PostPage;
