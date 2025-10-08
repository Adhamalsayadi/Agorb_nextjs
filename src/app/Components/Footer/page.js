export default function Footer() {
  return (
    <div>
      <footer>
        <div className="container">
          <div className="elements">
            <div className="ele1">
              <h2>↪ Logo </h2>
              <p> text of p</p>
              <hr />
              <p> text of p</p>
            </div>
            <div className="Company">
              <h2>Company </h2>

              <ul className="links">
                <li>Services </li>
                <li>About </li>
                <li>Blog </li>
                <li>Terms </li>
                <li>Cookies policy </li>
              </ul>
            </div>
            <div className="support">
              <h2>support </h2>

              <ul className="links">
                <li>support </li>
                <li>How it works </li>
                <li>pricing </li>
                <li>help center </li>
                <li>Cookies policy </li>
              </ul>
            </div>
            <div className="newsletter">
              <h2> newsletter </h2>
              <input type="email" placeholder="enter your email here" />
              <div className="socail">
                <span>📞</span>
                <span>📞</span>
                <span>📞</span>
                <span>📞</span>
              </div>
            </div>
          </div>
          <hr />
          <div className="copy">
            <p>All rights reserved for @adham</p> <span>Terms of Services</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
