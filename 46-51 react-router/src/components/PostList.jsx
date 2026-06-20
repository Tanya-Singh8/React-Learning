import { useContext, useEffect } from "react";
import { useLoaderData } from "react-router-dom";
import Post from "./Post";
import { PostListContext } from "../store/post-list-store";
import WelcomeMessage from "./WelcomeMessage";
import LoadingSpinner from "./LoadingSpinner";

const PostList = () => {
  const { postList, addInitialPosts } = useContext(PostListContext);

  const loaderPosts = useLoaderData();

  useEffect(() => {
    addInitialPosts(loaderPosts);
  }, [loaderPosts]);

  return (
    <>
      {postList.length === 0 && <LoadingSpinner />}

      {postList.length === 0 && <WelcomeMessage />}

      {postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </>
  );
};



export const postLoader = () => {
  const controller = new AbortController();

  return fetch("https://dummyjson.com/posts", {
    signal: controller.signal,
  })
    .then((res) => res.json())
    .then((data) => {
      return(data.posts);
     
    });
};

export default PostList;
