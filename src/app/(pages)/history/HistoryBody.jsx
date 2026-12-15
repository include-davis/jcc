"use client";

import { useEffect, useRef, useState } from 'react';
import styles from "./history.module.scss";
import CmsImage from "@/app/(pages)/_components/cmsImage/CmsImage";

const CAROUSEL_VISIBLE_COUNT = 3;

// navBar.module.scss .navShell has no explicit height; it's a sticky
// element sized by its padding (2.3125rem top/bottom) plus the 55px
// logo, so scroll targets need this much extra offset to clear it.
const NAVBAR_OFFSET = 140;

export default function HistoryBody({ years }) {
  const [expandedYears, setExpandedYears] = useState({});
  const [carouselIndex, setCarouselIndex] = useState({});
  // Year to scroll to once its section has expanded (set by "Learn More").
  const scrollTargetYear = useRef(null);
  const yearItemRefs = useRef({});

  const toggleYear = (year) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const shiftCarousel = (year, direction, totalImages) => {
    const maxIndex = Math.max(totalImages - CAROUSEL_VISIBLE_COUNT, 0);
    setCarouselIndex((prev) => {
      const current = prev[year] || 0;
      const next = Math.min(Math.max(current + direction, 0), maxIndex);
      return { ...prev, [year]: next };
    });
  };

  const handleLearnMore = (year) => {
    setExpandedYears((prev) => ({ ...prev, [year]: true }));
    scrollTargetYear.current = year;
  };

  // Runs after the expanded section has rendered, so its position is final.
  useEffect(() => {
    const year = scrollTargetYear.current;
    if (!year) return;
    scrollTargetYear.current = null;
    const target = yearItemRefs.current[year];
    if (target) {
      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: targetTop - NAVBAR_OFFSET, behavior: 'smooth' });
    }
  }, [expandedYears]);

  return (
    <section id="our-past" className={styles.timelineSection}>
      <h2 className={styles.sectionTitle}>Our Past History</h2>

      <div className={styles.timeline}>
        {years.map((entry) => (
          <div
            key={entry.year}
            className={`${styles.timelineRow} ${entry.side === 'left' ? styles.rowLeft : styles.rowRight}`}
          >
            <div className={styles.leftSlot}>
              {entry.side === 'left' && (
                <div className={styles.entryCard}>
                  <p className={styles.entryYear}>{entry.year}</p>
                  <CmsImage
                    src={entry.timelineImage}
                    alt={`JCC ${entry.year}`}
                    className={styles.entryImage}
                  />
                  <button className={styles.learnMoreBtn} onClick={() => handleLearnMore(entry.year)}>Learn More</button>
                </div>
              )}
            </div>
            <div className={styles.rightSlot}>
              {entry.side === 'right' && (
                <div className={styles.entryCard}>
                  <p className={styles.entryYear}>{entry.year}</p>
                  <CmsImage
                    src={entry.timelineImage}
                    alt={`JCC ${entry.year}`}
                    className={styles.entryImage}
                  />
                  <button className={styles.learnMoreBtn} onClick={() => handleLearnMore(entry.year)}>Learn More</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Our Future */}
      <div id="our-future" className={styles.ourFuture}>
        <div className={styles.ourFutureInner}>
          <h2 className={styles.futureTitle}>Our Future</h2>
          <p className={styles.futureBody}>
            We aim to continue expanding our services and outreach, focusing on holistic health and wellness for the communities we serve. Our future initiatives include increasing our volunteer base, enhancing our partnerships, and supporting the next generation of healthcare professionals. Join us in making a lasting impact on the health and well-being of our community.
          </p>
        </div>
      </div>

      {/* Additional Information */}
      <section className={styles.additionalInfoSection}>
        <h2 className={styles.additionalInfoTitle}>Additional Information</h2>
        <p className={styles.additionalInfoSubtitle}>Read more about what we did each year!</p>

        <div className={styles.yearList}>
          {years.map((entry) => {
            const isOpen = !!expandedYears[entry.year];
            const index = carouselIndex[entry.year] || 0;
            const maxIndex = Math.max(entry.images.length - CAROUSEL_VISIBLE_COUNT, 0);

            return (
              <div
                key={entry.year}
                className={styles.yearItem}
                ref={(el) => { yearItemRefs.current[entry.year] = el; }}
              >
                <button
                  type="button"
                  className={styles.yearHeader}
                  onClick={() => toggleYear(entry.year)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.yearLabel}>{entry.year}</span>
                  <img
                    src="/dropdown_arrow.svg"
                    alt=""
                    className={`${styles.dropdownIcon} ${isOpen ? styles.dropdownIconOpen : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className={styles.yearContent}>
                    <div className={styles.carousel}>
                      <button
                        type="button"
                        className={styles.carouselArrow}
                        onClick={() => shiftCarousel(entry.year, -1, entry.images.length)}
                        disabled={index === 0}
                        aria-label={`Show earlier photos for ${entry.year}`}
                      >
                        <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
                          <path d="M10 2L2 10L10 18" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>

                      <div className={styles.carouselTrack}>
                        {entry.images.slice(index, index + CAROUSEL_VISIBLE_COUNT).map((img, i) => (
                          <CmsImage
                            key={index + i}
                            src={img}
                            alt={`${entry.year} highlight ${index + i + 1}`}
                            className={styles.carouselImage}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        className={styles.carouselArrow}
                        onClick={() => shiftCarousel(entry.year, 1, entry.images.length)}
                        disabled={index >= maxIndex}
                        aria-label={`Show more photos for ${entry.year}`}
                      >
                        <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
                          <path d="M2 2L10 10L2 18" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>

                    <p className={styles.yearDescription} dangerouslySetInnerHTML={{ __html: entry.description }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}
