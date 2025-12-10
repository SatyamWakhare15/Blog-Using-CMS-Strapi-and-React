import "./Blog.css";
import BlogList from "./BlogList";

function App() {
  return (
    <div 
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "right",
        alignItems: "flex-start",
        backgroundColor: "#1a1a1a",
        paddingTop: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          padding: "20px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "white",
            marginBottom: "20px",
          }}
        >
          My Blog
        </h1>

        <BlogList />
      </div>
    </div>
  );
}

export default App;
