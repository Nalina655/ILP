import dynamic from 'next/dynamic';
import { Button } from '../components/button/button';

const YoutubeSkeleton = dynamic(
  () =>
    import('../components/youtube-skeleton/youtube-skeleton').then(
      (mod) => mod.YoutubeSkeleton
    ),
  { ssr: false }
);

export default function Home() {
  return (
    <main style={{ padding: '20px' }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>
        Bit Components Playground
      </h1>
      <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>
        Button Component
      </h2>
      <Button>Click Me</Button>
      <h2 style={{ fontSize: '18px', margin: '40px 0 10px' }}>
        YouTube Skeleton
      </h2>
      <YoutubeSkeleton rows={2} columns={3} />
    </main>
  );
}
