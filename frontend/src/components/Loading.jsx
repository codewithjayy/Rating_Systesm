const Loading = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        backgroundColor: "#f8fafc",
      }}
    >
      <div
        style={{
          width: "60px",
          height: "60px",
          border: "5px solid #e5e7eb",
          borderTop: "5px solid #2563eb",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
        }}
      />

      <h3
        style={{
          marginTop: "20px",
          color: "#374151",
          fontWeight: "500",
          letterSpacing: "0.5px",
        }}
      >
        Loading...
      </h3>

      <p
        style={{
          color: "#6b7280",
          marginTop: "5px",
          fontSize: "14px",
        }}
      >
        Please wait a moment
      </p>

      <style>
        {`
          @keyframes spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
};

export default Loading;

