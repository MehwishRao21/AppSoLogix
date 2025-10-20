import Link from "next/link";

export default function NavItem({ nav }) {
  return (
    <div className="header__nav-axtra">
      <ul className="main-menu-axtra">
        {nav.map((el, i) => (
          <li key={i}>
            <Link href={el.link}>{el.nav_name}</Link>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .header__nav-axtra {
          display: flex;
          align-items: center;
        }

        .main-menu-axtra {
          display: flex;
          list-style: none;
          gap: 45px;
          margin: 0;
          padding: 0;
        }

        .main-menu-axtra li a {
          color: #ffffff;
          font-size: 15px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .main-menu-axtra li a:hover {
          color: #999999;
        }
      `}</style>
    </div>
  );
}
