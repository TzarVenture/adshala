"use client";

import { useState } from "react";
import Link from "next/link";
import faq_data from "@/data/home-data/FaqData";
import "./faq-compact.css";

/** Homepage FAQ: heading on the left, one-open-at-a-time accordion on the right. */
export default function FaqCompact() {
  const items = faq_data.filter((f) => f.page === "home_1");
  const [open, setOpen] = useState<number | null>(items[0]?.id ?? null);

  return (
    <section className="fq-section" aria-labelledby="fq-heading">
      <div className="container">
        <div className="fq-layout">
          <div className="fq-intro">
            <h2 id="fq-heading" className="fq-title">Frequently Asked Questions</h2>
            <p className="fq-text">Quick answers about courses, fees, certificates and career support.</p>
            <Link href="/faq" className="fq-link">See all FAQs <i className="fas fa-arrow-right" aria-hidden="true"></i></Link>
            <p className="fq-call">Still have a question? Call <a href="tel:+917760775875">+91 77607 75875</a></p>
          </div>

          <div className="fq-list">
            {items.map((item) => {
              const isOpen = open === item.id;
              return (
                <div key={item.id} className={`fq-item${isOpen ? " is-open" : ""}`}>
                  <h3 className="fq-q">
                    <button
                      type="button"
                      id={`fq-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`fq-panel-${item.id}`}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                    >
                      {item.question}
                      <span className="fq-icon" aria-hidden="true"></span>
                    </button>
                  </h3>
                  <div id={`fq-panel-${item.id}`} role="region" aria-labelledby={`fq-btn-${item.id}`} className="fq-a">
                    <div><p>{item.answer}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
