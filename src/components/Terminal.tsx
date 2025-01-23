const Terminal: React.FC = () => {
  return (
    <div
      style={{
        backgroundColor: "#0d0d0d",
        color: "#00ff00",
        fontFamily: "Fira Code, monospace",
        padding: "20px",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ flex: 1, overflowY: "auto" }}>
        <p>Welcome to My Console App!</p>
      </div>
      <input
        type="text"
        style={{
          backgroundColor: "transparent",
          color: "#00ff00",
          border: "none",
          outline: "none",
          fontFamily: "inherit",
          fontSize: "16px",
        }}
        placeholder="Type a command..."
      />
    </div>
  );
};

export default Terminal;
