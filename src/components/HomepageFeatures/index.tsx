import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  image: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: '跨平台支持',
    image: require('@site/static/img/cross-platform.png').default,
    description: (
      <>
        基于 Flutter 构建，支持 Windows、macOS、Linux、Android 和 iOS，
        让你在任何设备上都能畅快使用 TouchFish。
      </>
    ),
  },
  {
    title: '现代化设计',
    image: require('@site/static/img/modern-design.png').default,
    description: (
      <>
        采用 Material Design 设计语言，提供流畅的用户体验和优雅的界面，
        支持深色模式和浅色模式自动切换。
      </>
    ),
  },
  {
    title: '开源自由',
    image: require('@site/static/img/open.png').default,
    description: (
      <>
        采用 GNU AGPL-3.0 许可证开源，欢迎社区贡献。
        你可以自由地使用、修改和分发本软件。
      </>
    ),
  },
];

function Feature({title, image, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img src={image} className={styles.featureSvg} alt={title} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
