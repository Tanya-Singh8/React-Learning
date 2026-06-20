import { createContext, useState, useReducer, useEffect } from "react";

export const PostListContext = createContext({
  postList: [],
  addPost: () => {},
 
  deletePost: () => {},
});

const postListReducer = (currPostList, action) => {
  switch (action.type) {
    case "DELETE_POST":
      return currPostList.filter(
        (post) => post.id !== action.payload.postId
      );

    case "ADD_INITIAL_POSTS":
      return action.payload.posts;

    case "ADD_POST":
      return [action.payload, ...currPostList];

    default:
      return currPostList;
  }
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, []);


  const addPost = (post) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: post,
    });
  };

  const addInitialPosts = (posts) => {
    dispatchPostList({
      type: "ADD_INITIAL_POSTS",
      payload: { posts },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: { postId },
    });
  };

 

  return (
    <PostListContext.Provider
      value={{
        postList,
        addPost,
        deletePost,
      addInitialPosts,
      }}
    >
      {children}
    </PostListContext.Provider>
  );
};

export default PostListProvider;