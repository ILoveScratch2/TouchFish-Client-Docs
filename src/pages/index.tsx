import type {ReactNode} from 'react';
import {useState, useEffect} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';


function useTypewriter(texts: string[], typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentText.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, textIndex, isDeleting, texts, typingSpeed, deletingSpeed, pauseTime]);

  return displayText;
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  const typewriterTexts = [
    '你的 >_ 下一个 聊天软件',
    '你的 >_ 跨平台 聊天软件',
    '你的 >_ 开源 聊天软件',
    '你的 >_ 可自部署 聊天软件',
    '你的 >_ 个性化 聊天软件',
  ];
  const displayText = useTypewriter(typewriterTexts, 100, 50, 2000);

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.logoContainer}>
          <img 
            src={require('@site/static/img/touchfish.png').default}
            alt="TouchFish Client Logo" 
            className={styles.logo}
          />
        </div>
        <Heading as="h1" className={clsx("hero__title", styles.title)}>
          TouchFish Client
        </Heading>
        <p className={clsx("hero__subtitle", styles.subtitle)}>
          <span className={styles.typewriter}>
            {displayText}
            <span className={styles.cursor}>|</span>
          </span>
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            快速开始 →
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="https://github.com/ILoveScratch2/TouchFish-Client/releases"
            style={{marginLeft: '1rem'}}>
            下载客户端
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`欢迎使用 ${siteConfig.title}`}
      description="TouchFish Client 是一个基于 Flutter 构建的现代化跨平台聊天客户端，支持 Windows、macOS、Linux、Android 和 iOS">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
