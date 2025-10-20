import { useRef } from "react";
import Canvas from "../canvas/Canvas";
import Image from "next/image";
import NavItem from "../nav/NavItem";
import LogoItem from "../logo/LogoItem";
import MenuDark from "../../../public/assets/imgs/icon/menu-dark.png";

export default function Header4({ navData }) {
  const ofCanvasArea = useRef();

  const openCanvas = () => {
    ofCanvasArea.current.style.opacity = "1";
    ofCanvasArea.current.style.visibility = "visible";
  };

  return (
    <>
      <header className="header__area-axtra">
        <div className="header__inner-axtra">
          {/* Left: Logo */}
          <div className="header__logo">
            <LogoItem />
          </div>

          {/* Center/Right: Navigation */}
          <nav className="header__nav">
            {navData && navData.nav && navData.nav.length > 0 && (
              <NavItem nav={navData.nav} navStyle={4} />
            )}
          </nav>

          {/* Right: Dots Menu Icon */}
          <div className="header__menu-icon">
            <button onClick={openCanvas}>
              <Image
                priority
                width={24}
                height={24}
                src={MenuDark}
                alt="Menu Icon"
              />
            </button>
          </div>
          <div className="header__dots">
  <span>   </span>
  <span>   </span>
  <span>   </span>
  
  
</div>

        </div>
      </header>

      <Canvas ofCanvasArea={ofCanvasArea} />
    </>
  );
}
