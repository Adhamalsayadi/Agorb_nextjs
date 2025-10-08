import Card from "../../Components/Card/page";
import Link from "next/link";
import "../../Compontes.css";
import { notFound } from "next/navigation";
export default async function Servicesdetails({ params }) {
  const { serviceid } = params;
  if (serviceid > 100) {
    notFound();
  }
  console.log(serviceid);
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
      {serviceid}
      <Link
        href={"/services"}
        style={{
          textDecoration: "none",
          backgroundColor: "green",
          borderRadius: "3px",
          textAlign: "center",
          cursor: "pointer",
          margin: "20px",
          width: "50px",
          padding: "5px",
        }}
      >
        back ⬅
      </Link>
    </div>
  );
}
