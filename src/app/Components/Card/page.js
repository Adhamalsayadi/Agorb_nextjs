import Link from "next/link";
export default function Card({}) {
  return (
    <div className="Card">
      <div className="container">
        <div className="cont">
          <div className="preveiw">
            <h2>Logo Logo Logo Logo Logo</h2>
            <p>
              Liiiiiiyyyyyyyyyyyyyddddddddddddabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
            </p>
          </div>

          <div className="Cards">
            <div className="con">
              <div className="image"></div>
              <div className="inner-con">
                <h2> Our Trending Articles</h2>
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Facilis at delectus repudiandae accusamus
                </p>{" "}
                <Link
                  href={"/Header"}
                  style={{
                    textDecoration: "none",
                    color: "black",
                  }}
                >
                  learn more <span>↗</span>
                </Link>
              </div>
            </div>{" "}
            <div className="con">
              <div className="image"></div>
              <div className="inner-con">
                <h2> noruhug.dfn fadyg;iarko</h2>
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Facilis at delectus repudiandae accusamus
                </p>{" "}
              </div>
            </div>{" "}
          </div>
        </div>
      </div>
    </div>
  );
}
