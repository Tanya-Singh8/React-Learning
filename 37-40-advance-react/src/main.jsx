import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PostListProvider from "./store/post-list-store";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PostListProvider>
      <App />
    </PostListProvider>
  </StrictMode>
);