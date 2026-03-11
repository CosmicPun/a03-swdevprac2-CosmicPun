import Image from "next/image";
import styles from "./card.module.css";

export default function Card() {
    return (
        <div className={styles.card}>
            <div className={styles.cardimg}>
                <Image src={'/img/event1.jpg'}
                alt='cover'
                fill={true}
                style={{objectFit: 'cover', objectPosition: 'bottom'}}/>
            </div>
            <div className={styles.cardtext}>
                <div className={styles.cardtopic}>The Grand Ballroom</div>
                <div className={styles.carddesc}>A spacious and elegant venue perfect for weddings, conferences, and large events.</div>
            </div>
        </div>
    );
}