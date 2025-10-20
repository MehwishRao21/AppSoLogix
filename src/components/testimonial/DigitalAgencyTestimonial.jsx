import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import Testimonial11 from "../../../public/assets/imgs/testimonial/1/1.png";
import Testimonial12 from "../../../public/assets/imgs/testimonial/1/2.png";
import Testimonial13 from "../../../public/assets/imgs/testimonial/1/3.png";

const DigitalAgencyTestimonial = () => {
  const testimonialArea = useRef();

  // Modal refs
  const modalTestimonial1 = useRef(null);
  const modalTestimonial2 = useRef(null);
  const modalTestimonial3 = useRef(null);

  const modalTrigger1 = useRef(null);
  const modalTrigger2 = useRef(null);
  const modalTrigger3 = useRef(null);

  const modalClose1 = useRef(null);
  const modalClose2 = useRef(null);
  const modalClose3 = useRef(null);

  useEffect(() => {
    if (!testimonialArea.current) return;

    // Modal 1
    if (modalTestimonial1.current && modalTrigger1.current && modalClose1.current) {
      modalTrigger1.current.addEventListener("click", () => {
        modalTestimonial1.current.classList.add("modal-show");
      });
      modalClose1.current.addEventListener("click", () => {
        modalTestimonial1.current.classList.remove("modal-show");
      });
    }

    // Modal 2
    if (modalTestimonial2.current && modalTrigger2.current && modalClose2.current) {
      modalTrigger2.current.addEventListener("click", () => {
        modalTestimonial2.current.classList.add("modal-show");
      });
      modalClose2.current.addEventListener("click", () => {
        modalTestimonial2.current.classList.remove("modal-show");
      });
    }

    // Modal 3
    if (modalTestimonial3.current && modalTrigger3.current && modalClose3.current) {
      modalTrigger3.current.addEventListener("click", () => {
        modalTestimonial3.current.classList.add("modal-show");
      });
      modalClose3.current.addEventListener("click", () => {
        modalTestimonial3.current.classList.remove("modal-show");
      });
    }

    // Image hover movement
    const moveImages = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const imgs = testimonialArea.current.querySelectorAll(".testimonial__img img");

      imgs.forEach((img) => {
        gsap.to(img, {
          x: x > centerX ? 15 : -15,
          y: y > centerY ? 15 : -15,
          duration: 5,
          ease: "power4.out",
        });
      });
    };

    testimonialArea.current.addEventListener("mousemove", moveImages);

    // Cleanup
    return () => {
      testimonialArea.current.removeEventListener("mousemove", moveImages);
    };
  }, []);

  return (
    <section className="testimonial__area" ref={testimonialArea}>
      <div className="container g-0 line">
        <span className="line-3"></span>
        <div className="row">
          <div className="col-xxl-8 col-xl-8 col-lg-8 col-md-8">
            <div className="testimonial__wrapper">
              {/* Testimonial 1 */}
              <div className="testimonial__item item-1">
                <div className="button modal-trigger" ref={modalTrigger1}>
                  <div className="testimonial__img b-right">
                    <Image priority width={330} style={{ height: "auto" }} src={Testimonial11} alt="Testimonial Image" />
                  </div>
                  <h2 className="testimonial__title">Jessica Sherlock</h2>
                  <h3 className="testimonial__role">Manager, Oitaka</h3>
                </div>
                <div className="modal" ref={modalTestimonial1}>
                  <button ref={modalClose1}>Close</button>
                  <p>Modal content 1</p>
                </div>
              </div>

              {/* Section title */}
              <div className="sec-title-wrapper text-anim">
                <h4 className="sec-sub-title">Testimonials</h4>
                <h5 className="sec-title title-anim">
                  Clients <br /> feedback
                </h5>
                <p>
                  Our happy customers give us impactfull and positive feedback on our services, customer supports & etc.
                </p>
              </div>

              {/* Testimonial 2 */}
              <div className="testimonial__item item-2">
                <div className="button modal-trigger-2" ref={modalTrigger2}>
                  <div className="testimonial__img b-left">
                    <Image priority width={220} height={300} src={Testimonial13} alt="Testimonial Image" />
                  </div>
                  <h2 className="testimonial__title">Jessica Sherlock</h2>
                  <h3 className="testimonial__role">Manager, Oitaka</h3>
                </div>
                <div className="modal" ref={modalTestimonial2}>
                  <button ref={modalClose2}>Close</button>
                  <p>Modal content 2</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="testimonial__item item-3 img-">
              <div className="button modal-trigger-3" ref={modalTrigger3}>
                <div className="testimonial__img b-left">
                  <Image priority width={260} height={360} src={Testimonial12} alt="Testimonial Image" />
                </div>
                <h2 className="testimonial__title">Adam Smith</h2>
                <h3 className="testimonial__role">Manager, Oitaka</h3>
              </div>
              <div className="modal" ref={modalTestimonial3}>
                <button ref={modalClose3}>Close</button>
                <p>Modal content 3</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalAgencyTestimonial;
