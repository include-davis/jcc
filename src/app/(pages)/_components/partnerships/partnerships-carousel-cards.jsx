import React from "react";
import styles from "./partnerships-carousel-cards.module.scss";
import CmsImage from "@/app/(pages)/_components/cmsImage/CmsImage";

export default function PartnershipsCarouselCards({ image, title}) {
    return (
        <div className={styles.carouselCard}>
            <CmsImage src={image} alt={title} className={styles.logo}/>
        </div>
    );
}