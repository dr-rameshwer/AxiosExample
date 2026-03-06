import { useEffect, useState } from "react";

import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  async function getPosts() {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    console.log("res", res);
    setPosts(res.data);
    console.log("posts", posts);
  }

  useEffect(() => {
    getPosts();
  }, []);
  return (
    <>
      <h1>Axios Example</h1>
      {posts.map((post) => {
        return (
          <tr key={post.id}>
            <td>{post.id}</td>
            <td>{post.title}</td>
            <td>{post.body}</td>
          </tr>
        );
      })}

      {posts.map((p) => {
        return (
          <div key={p.id}>
            <h1>{p.userId}</h1>
            <h2>{p.title}</h2>
            <h3>{p.body}</h3>
          </div>
        );
      })}
    </>
  );
}

export default App;
