import React, { useEffect, useState } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [offline, setOffline] = useState(!navigator.onLine);
const [visible, setVisible] = useState(5);
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
        const data = await res.json();
        setPosts(data);
        localStorage.setItem("posts", JSON.stringify(data));
      } catch (error) {
        const cached = localStorage.getItem("posts");
        if (cached) setPosts(JSON.parse(cached));
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="pt-20 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Posts</h1>
      {offline && <p className="text-red-500 mb-3">Offline mode — showing cached posts</p>}
      <div className="w-full             
sm:w-1/2          
md:w-1/3          
lg:w-1/4  space-y-3">
        {posts.length ? (
          posts.slice(0, visible).map((p) => (
            <div key={p.id} className="bg-white shadow-md rounded-md p-4">
              <h2 className="font-semibold text-lg">{p.title}</h2>
              <p className="text-gray-600">{p.body}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No posts available</p>
        )}
      </div>
    </div>
  );
}
