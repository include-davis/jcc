import Link from "next/link";
import styles from "./home.module.scss";
import HeroSlideshow from "./HeroSlideshow";
import { LOGO_SRC, getSiteSettings } from "@/app/(pages)/_data/site";
import { getHeroSlides } from "@/app/(pages)/_data/home";
import { getCommittees } from "@/app/(pages)/_data/committees";
import CmsImage from "@/app/(pages)/_components/cmsImage/CmsImage";

export default async function Home() {
  const [slides, committees, { joinFormLink }] = await Promise.all([
    getHeroSlides(),
    getCommittees(),
    getSiteSettings(),
  ]);
  // The "Apply to Join" hero slide used to link to the (now-removed) /join
  // page — point it at the same CMS-provided Google Form the navbar uses.
  const heroSlides = slides.map((slide) =>
    slide.btnLink === "/join" ? { ...slide, btnLink: joinFormLink } : slide
  );

  return (
    <main className={styles.container}>
      <HeroSlideshow slides={heroSlides} />

      <section className={styles.sectionMiddle}>
        <section id="our-mission" className={styles.OurMissionContainer}>
          <article className={styles.OurMissionLeftContent}>
            <h2 className={styles.MissionTitle}>Our Mission</h2>

            <p className={styles.MissionText}>
              Our organization is dedicated to delivering high-quality care and assistance to
              underprivileged communities that pose a higher risk for toxic stress, with a primary
              focus on the Winters Community. Addressing public health concerns related to
              individuals&apos; well-being requires an intersectional approach that acknowledges,
              understands, and responds to the signs, symptoms, and risks of trauma. Upholding a
              trauma-informed approach is essential to how we effectively support the health needs
              of patients who are at risk of having experienced Adverse Childhood Experiences
              (ACEs) and toxic stress. By integrating the four pillars of leadership, humility,
              empathy, and responsibility, our goal is to work together to provide equal care with
              respect to the social, mental, and overall health of our communities.
            </p>
          </article>

          <figure className={styles.MissionImgCircle}>
            <img
              className={styles.MissionImg}
              src={LOGO_SRC}
              alt="JCC Logo"
            />
          </figure>
        </section>
      </section>

      <section id="our-committees" className={styles.OurCommitteesContainer}>
        <header className={styles.OurCommitteesTopContent}>
          <h2 className={styles.OurCommitteesTitle}>Our Committees</h2>

          <p className={styles.OurCommitteesDescription}>
            Our Clinic consists of 5 different committees all focused on a
            different area of health care. Learn more about each committee by
            clicking the links below:
          </p>
        </header>


        <section className={styles.OurCommitteesBottomContent}>
          {committees.map((committee) => (
            <article className={styles.CommitteeItem} key={committee.link}>
              <CmsImage
                className={styles.CommitteeIcon}
                src={committee.icon}
                alt="Committee logo"
              />

              <Link href={committee.link} className={styles.CommitteeButton}>
                <span className={styles.CommitteeButtonText}>
                  {committee.name}
                </span>

                <img
                  className={styles.CommitteeArrowIcon}
                  src="/Our_Committees_Arrow.svg"
                  alt=""
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </section>
      </section>

      <div id="recruitment" className={styles.sectionBottom}>
        <div className={styles.learnMoreCard}>
          <h2 className={styles.learnMoreTitle}>Recruitment</h2>

          <p className={styles.learnMoreText}>
            Want to learn more about our clinic and how to get involved? Click here to learn more about our recruitment process.
          </p>
          <Link href={joinFormLink} target="_blank" rel="noopener noreferrer" className={styles.secondaryButton}>
            Join Us
          </Link>
        </div>
      </div>
    </main>
  );
}
