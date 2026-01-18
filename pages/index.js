import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
        </p>

        <ul>
          <li>
            <strong>When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.</strong>
            <p> - I am more drawn in the layouts and backend of a website since I enjoy the challenge of creating a secure and efficient system that manages databases and user authentication. Despite the fact that I am conscious of my limited understanding in this field. Whereas, having a visually appealing UI is essential, I believe it is more enjoyable to ensure that the fundamental systems are stable and functional.</p>
          </li>

          <li>
            <strong>Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?</strong>
            <p> - In my perspective, I am really eager to learn React and Next.js because I know they are essential for building modern, high-performance web applications. Some of my friends know how to use Tailwind CSS they allow them to create attractive and professional websites without having to write thousands of lines of custom CSS. I just want to know this too. I guess, mastering these frameworks will allow me to create more interactive projects and give me a strong advantage when entering the profession tech industry.</p>
          </li>

          <li>
            <strong>What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?</strong>
            <p> - For me, I've always desired to know how to create smooth, scroll-driven animations that make things flow into place as you navigate down a page. It's amazing how programming can synchronize visual motion with human behavior to create such an immersive, professional experience. I would like to understand the process behind these interactive transitions because I know it would certainly improve my frontend skills.</p>
          </li>
        </ul>

        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}
