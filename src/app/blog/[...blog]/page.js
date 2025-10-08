import Card from "../../Components/Card/page";
import Link from "next/link";
import "../../Compontes.css";

export default async function Blog({ params }) {
  const { blog } = await params;

  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        borderRadius: "5px",
        minWidth: "100px",
        flexDirection: "column",
      }}
      className="container"
    >
      {blog}
      <Link
        href={"/"}
        style={{
          textDecoration: "none",
          borderRadius: "3px",
          backgroundColor: "green",
          padding: "5px",
        }}
      >
        {" "}
        ⬅ back
      </Link>
    </div>
  );
}
