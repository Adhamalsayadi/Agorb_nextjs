import Link from "next/link";

export default function Content() {
  return (
    <div className="Content">
      <div className="container">
        <div className="cont">
          <div className="title1">
            <h2>Sustainable Future Insights</h2>
          </div>

          <div className="text">
            <p>
              Articles and research around sustainable agriculture, soil health,
              and climate-smart farming.
            </p>
            <Link
              href={"/Header"}
              style={{
                textDecoration: "none",
              }}
            >
              learn more <span>➡</span>
            </Link>
          </div>
        </div>

        <div className="image"></div>
        <div className="circle">
          <span className="active"></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
