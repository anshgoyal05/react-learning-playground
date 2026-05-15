import React from "react";

const POSTS_DATA = [
  {
    id: 1,
    username: "dev_traveler",
    content: "Just finished my first React project!",
    likes: 24,
    comments: ["Great job!", "Keep it up!", "React is awesome."]
  },
  {
    id: 2,
    username: "chef_logic",
    content: "The secret to a perfect steak is the sear.",
    likes: 85,
    comments: ["Recipe please?", "Cast iron or grill?"]
  }
];

export function Parent() {
  let data = "Hello from Parent Component";
  return (
    <Child himanshu={data} test={45} />
  )
}

export function Child(props) {
  return (
    <p>{props.himanshu}</p>
  )
}


// Child Component
const CommentItem = ({ text }) => {
  return (
    <li style={{ backgroundColor: "#eee", padding: "5px", margin: "5px" }}>
      {text}
    </li>
  );
};

// Parent Component
const PostCard = ({ post }) => {
  return (
    <>
      <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
        <h3>{post.username}</h3>
        <p>{post.content}</p>

        <p>
          Likes:{" "}
          <span
            style={{
              color: post.likes > 50 ? "red" : "black",
              fontWeight: post.likes > 50 ? "bold" : "normal"
            }}
          >
            {post.likes}
          </span>
        </p>

        <h4>Comments:</h4>
        <ul>
          {post.comments.map((c, index) => (
            <CommentItem key={index} text={c} />
          ))}
        </ul>
      </div>
    </>
  );
};

// Grandparent Component
const App = () => {
  return (
    <>
      <h2>Social Feed</h2>

      {POSTS_DATA.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
};

export default App;