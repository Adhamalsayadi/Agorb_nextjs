import Link from "next/link";
import "../../Compontes.css";
export default function Blogui({ blog }) {
  return (
    <div className="Card">
      <div className="container">
        <div className="cont">
          <div className="preveiw">
            <h2>Sustainable Future Insights</h2>
            <p>
              Articles and research around sustainable agriculture, soil health,
              and climate-smart farming.
            </p>
          </div>

          <div className="Cards">
            <div className="con">
              <div className="image"></div>
              <div className="inner-con">
                <h2> noruhug.dfn fadyg;iarko</h2>
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Facilis at delectus repudiandae accusamus
                </p>{" "}
                <Link
                  href={`/blog/${blog}`}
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
