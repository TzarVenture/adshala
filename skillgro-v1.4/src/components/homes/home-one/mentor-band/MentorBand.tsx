"use client";

import { useState } from "react";
import Image from "next/image";
import EnquiryLeadPopup from "@/components/common/popups/EnquiryLeadPopup";
import BtnArrow from "@/svg/BtnArrow";
import studentImg from "@/assets/img/others/newsletter_img.png";
import arcShape from "@/assets/img/others/newsletter_shape01.png";
import dotsShape from "@/assets/img/others/newsletter_shape02.png";
import curlShape from "@/assets/img/others/newsletter_shape03_yellow.png";
import "./mentor-band.css";

/** Homepage 1:1 guidance band, in the layout of the site's original newsletter strip. */
export default function MentorBand() {
  const [open, setOpen] = useState(false);

  return (
    <section className="newsletter__area mb-area" aria-labelledby="mb-heading">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <div className="newsletter__img-wrap">
              <Image src={studentImg} alt="" />
              <Image src={arcShape} alt="" />
              <Image src={dotsShape} alt="" className="alltuchtopdown" />
            </div>
          </div>
          <div className="col-lg-8">
            <div className="newsletter__content mb-content">
              <h2 id="mb-heading" className="title">
                Get Personalised <span>1:1 Guidance</span> from <br /> <span>Industry Mentors</span>
              </h2>
              <div className="mb-row">
                <p className="mb-text">Not sure which course fits you? Talk to a mentor about your goals, the right course and career options.</p>
                <button type="button" className="btn btn-two arrow-btn mb-btn" onClick={() => setOpen(true)}>
                  Enquire Now <BtnArrow />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="newsletter__shape">
        <Image src={curlShape} alt="" />
      </div>
      {open && <EnquiryLeadPopup onClose={() => setOpen(false)} source="Homepage mentor band" />}
    </section>
  );
}
