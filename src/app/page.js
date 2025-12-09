'use client';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.banner}>
        <h1>Bem Vindo!</h1>
        <h3>Como podemos ajudar você hoje?</h3>
      </section>

      <section className={styles.opcoes}>
        <h2>SERVIÇOS</h2>
        <h4>Aqui estão algumas coisas que talvez seja o que procura</h4>

        <div className={styles.container}>

          <div className={styles.card}>
            <Link href='/nacionalDex'>
              <h4>Dex Nacional</h4>
            </Link>
          </div>

          <div className={styles.card}>
            <Link href='/'>
              <h4>Habilidades</h4>
            </Link>
          </div>

          <div className={styles.card}>
            <Link href='/'>
              <h4>Movimentos</h4>
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}