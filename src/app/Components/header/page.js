"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "../../Compontes.css";
const links = [
  {
    href: "/",
    name: "Home",
  },
  {
    href: "/about",
    name: "About",
  },

  {
    href: "/services",
    name: "Services",
  },

  {
    href: "/blog",
    name: "Blog",
  },
];
export default function Header() {
  const path = usePathname();
  const activestyle = {
    color: "#a3eb37",
    fontWeight: "bold",
    paddingLeft: " 15px",
    textDecoration: "none",
    fontSize: "25px",
  };

  const link = links.map((li) => {
    const activelink = path === li.href;

    return (
      <li className="Linknks" style={{ listStyle: "none" }} key={li.name}>
        <Link
          style={
            activelink
              ? activestyle
              : {
                  paddingLeft: " 15px",
                  textDecoration: "none",
                  fontSize: "25px",
                  color: "black",
                }
          }
          href={li.href}
        >
          {li.name}
        </Link>
      </li>
    );
  });
  return (
    <div className="head">
      <header>
        <div className="container">
          <div className="nav">
            <Link
              href={"/"}
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "row",
              }}
            >
              <h2
                style={{
                  color: "rgb(163, 235, 55)",
                  fontWeight: "800",
                  cursor: "pointer",
                  paddingLeft: "10px",
                  flex: "1",
                }}
              >
                Agorb
              </h2>
            </Link>
            <ul> {link}</ul>

            <div className="conact">
              <Link
                href={"/Footer"}
                style={{
                  textDecoration: "none",
                }}
              >
                conact <span>↗</span>{" "}
              </Link>
            </div>
          </div>
        </div>
      </header>
      <div className="responsive">
        <faBars className="menu" />
        <Link
          href={"/"}
          style={{
            textDecoration: "none",
            display: "flex",
            flexDirection: "row",
          }}
        ></Link>
        <ul>
          {" "}
          {link}{" "}
          <div className="conact">
            <Link
              href={"/Footer"}
              style={{
                textDecoration: "none",
              }}
            >
              conact <span>↗</span>{" "}
            </Link>
          </div>
        </ul>
      </div>
    </div>
  );
}
