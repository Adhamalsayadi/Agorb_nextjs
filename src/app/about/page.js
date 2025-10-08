import Fqs from "../Components/fqs/page";
import Link from "next/link";
import "../Compontes.css";
export const metadata = {
  title: "about",
};
export default async function About() {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
  return (
    <div className="container">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "20px",
          borderRadius: "5px",
          minWidth: "100px",
          margin: "20px",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <p style={{ display: "block", paddingLeft: "20px" }}>
          {" "}
          here is about part
        </p>
        <Link
          href={"/"}
          style={{
            textDecoration: "none",
            borderRadius: "3px",
            textAlign: "center",
            borderRadius: "5px",
            backgroundColor: "green",
            width: "50px",
          }}
        >
          {" "}
          ⬅ go
        </Link>
      </div>
    </div>
  );
}
