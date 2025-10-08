import Link from "next/link";

export default function Fqs() {
  return (
    <div className="About">
      <div className="container">
        <div className="cont">
          <div className="text">
            <h2>
              Have a question?
              <br /> We are here to answer
            </h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facilis
              at delectus repudiandae accusamus eum necessitatibus illo omnis
            </p>
          </div>
          <div className="About-cont">
            <div className="quis">
              <p>supplier mapping</p>
              <Link
                href={"/"}
                style={{
                  textDecoration: "none",
                }}
              >
                ➖
              </Link>
            </div>

            <div className="inner-card">
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Facilis at delectus repudiandae accusamus eum necessitatibus
                illo omnis Lorem ipsum, dolor sit amet consectetur adipisicing
                elit. Facilis at delectus repudiandae accusamus eum
                necessitatibus illo omnis
              </p>
              <div className="image"></div>
            </div>
          </div>
          <div className="qusitions">
            <p>what is the main gool of site?</p>
            <Link
              href={"/"}
              style={{
                textDecoration: "none",
              }}
            >
              ➕
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
