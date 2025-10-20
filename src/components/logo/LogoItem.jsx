import Link from "next/link";

export default function LogoItem() {
  return (
    <div className="header__logo-axtra">
      <Link href="/" className="site-logo-text">
        <span className="brand">APPSOLOGIX</span>
        <span className="subtext">DIGITAL AGENCY STUDIO</span>
      </Link>

      <style jsx>{`
        .site-logo-text {
          display: flex;
          flex-direction: column;
          text-decoration: none;
          line-height: 1.1;
        }

        .brand {
          color: #ffffff;
          font-size: 28px;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-family: "Poppins", sans-serif;
        }

        .subtext {
          color: #bbbbbb;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 3px;
          font-weight: 400;
        }

        .site-logo-text:hover .brand {
          color: #999999;
        }
      `}</style>
    </div>
  );
}
