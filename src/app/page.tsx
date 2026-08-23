import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <nav className={styles.navbar}>
        <a href="/" className={styles.logo} aria-label="Yakında İş ana sayfa">
          <span>yakında</span>
          <strong>iş</strong>
          <i />
        </a>

        <a
          href="https://www.instagram.com/yakindais.alanya/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.navLink}
        >
          Bizi takip edin
        </a>
      </nav>

      <section className={styles.hero}>
        <div className={styles.badge}>
          <span />
          İlk bölgemiz Alanya’da yayında
        </div>

        <h1>
          İş de, çalışan da
          <span>yakında.</span>
        </h1>

        <p className={styles.description}>
          Yakında İş, iş arayanlarla işverenleri şehirlerinde ve ilçelerinde
          buluşturan yeni nesil yerel iş ilanı platformudur.
        </p>

        <div className={styles.actions}>
          <a
            href="https://www.instagram.com/yakindais.alanya/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            İlanları keşfedin
            <span aria-hidden="true">→</span>
          </a>

          <span className={styles.secondaryButton}>Çok yakında</span>
        </div>

        <div className={styles.features}>
          <div>
            <span className={styles.featureIcon}>●</span>
            <p>
              <strong>Yerel fırsatlar</strong>
              Şehrinizde ve ilçenizde
            </p>
          </div>

          <div>
            <span className={styles.featureIcon}>●</span>
            <p>
              <strong>Hızlı erişim</strong>
              Güncel ilanlara kolayca ulaşın
            </p>
          </div>

          <div>
            <span className={styles.featureIcon}>●</span>
            <p>
              <strong>Türkiye genelinde</strong>
              Yeni bölgeler çok yakında
            </p>
          </div>
        </div>
      </section>

      <div className={styles.visual} aria-hidden="true">
        <div className={styles.circleOne} />
        <div className={styles.circleTwo} />

        <div className={`${styles.locationCard} ${styles.cardOne}`}>
          <span>●</span>
          <div>
            <strong>İş fırsatları</strong>
            <small>Size en yakın ilanlar</small>
          </div>
        </div>

        <div className={`${styles.locationCard} ${styles.cardTwo}`}>
          <span>●</span>
          <div>
            <strong>Yerel bağlantılar</strong>
            <small>İşveren ve adaylar</small>
          </div>
        </div>

        <div className={styles.mapPin}>
          <div />
        </div>
      </div>

      <footer className={styles.footer}>
        <p>© 2026 Yakında İş</p>
        <p>Türkiye’nin her yerinde, size yakın fırsatlar.</p>
      </footer>
    </main>
  );
}