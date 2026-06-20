import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PostListProvider from "./store/post-list-store";
import App from "./routes/App.jsx";
import PostList, { postLoader } from "./components/PostList.jsx";
import CreatePost,{createPostAction} from "./components/CreatePost.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoadingSpinner from "./components/LoadingSpinner";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <PostList />, loader : postLoader },
      { path: "create-post", element: <CreatePost />, action: createPostAction },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PostListProvider>
      <RouterProvider
        router={router}
        fallbackElement={<LoadingSpinner />} 
      />
    </PostListProvider>
  </StrictMode>
);