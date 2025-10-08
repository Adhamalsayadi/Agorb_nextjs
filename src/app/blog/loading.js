import "../Compontes.css";
export default function Loading() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#777",
        padding: "20px",
        borderRadius: "5px",
        minWidth: "100px",
      }}
      className="container"
    >
      Loading...
    </div>
  );
}
