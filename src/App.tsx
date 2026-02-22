import { useEffect, useState } from "react";
import StateMorph from "./package";

export default function App() {
  const [outerConfig, setOuterConfig] = useState({
    isLoading: true,
    isError: false,
    isIdle: false,
    data: ["Users", "Posts"], // Outer has data
    loadingUI: <div>Loading users...</div>,
    errorUI: <div>Error loading users</div>,
    emptyUI: <div>No users</div>,
  });

  // const [innerConfig, setInnerConfig] = useState({
  //   isLoading: true, // Inner is still loading
  //   isError: false,
  //   isIdle: false,
  //   data: null,
  //   loadingUI: <div>Loading posts...</div>,
  //   emptyUI: <div>No posts</div>,
  // });

  useEffect(() => {
    // Simulate async data fetch
    const timer = setTimeout(() => {
      setOuterConfig((prev) => ({
        ...prev,
        isLoading: false,
        // Simulate error: isError: true,
        // Simulate empty: data: [],
        data: ["Item 1", "Item 2", "Item 3"],
      }));
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-8 space-y-4">
      <h1>Nested StateMorph Demo</h1>

      {/* Outer wrapper - shows content */}
      <StateMorph config={outerConfig}>
        <div className="p-4 bg-blue-50 rounded-lg">
          <h2>User List</h2>
          <ul>
            {outerConfig.data?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          {/* Inner wrapper - shows loading */}
          {/* <StateMorph config={innerConfig}>
            <div className="mt-4 p-4 bg-green-50 rounded">
              <h3>Posts List</h3>
              {innerConfig.data?.map((post, i) => (
                <div key={i}>{post.title}</div>
              ))}
            </div>
          </StateMorph> */}
        </div>
      </StateMorph>
    </div>
  );
}
