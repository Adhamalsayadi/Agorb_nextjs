import "../../Compontes.css";
import Link from "next/link";
export default function Servicecard({ serviceid, name, con }) {
  return (
    <div className="Card">
      <div className="container">
        <div className="cont">
          <div className="Cards">
            <div className="con">
              <div className="image"></div>
              <div className="inner-con">
                <h2> {name}</h2>
                <p>{con}</p>{" "}
                <Link
                  href={`/services/${serviceid}`}
                  style={{
                    textDecoration: "none",
                    color: "black",
                  }}
                >
                  learn more <span>↗</span>
                </Link>
              </div>
            </div>{" "}
          </div>
        </div>
      </div>
    </div>
  );
}
