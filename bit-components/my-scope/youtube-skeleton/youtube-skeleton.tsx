import React from 'react';

export type YoutubeSkeletonProps = {
  rows?: number;
  columns?: number;
};

function SkeletonBox({ className }: { className?: string }) {
  return <div className={`skeleton-box ${className || ''}`} />;
}

export function YoutubeSkeleton({ rows = 2, columns = 3 }: YoutubeSkeletonProps) {
  const cards = Array.from({ length: rows * columns });

  return (
    <div className="yt-skeleton-wrapper">
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }

        .yt-skeleton-wrapper {
          background: #fff0f0;
          min-height: 100vh;
          font-family: sans-serif;
        }

        /* NAVBAR */
        .yt-navbar {
          display: flex;
          align-items: center;
          padding: 8px 16px;
          gap: 12px;
          background: #fff0f0;
          border-bottom: 1px solid #f0dada;
        }
        .yt-navbar .menu-icon {
          width: 18px;
          height: 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          cursor: pointer;
        }
        .yt-navbar .menu-icon span {
          display: block;
          height: 2px;
          background: #333;
          border-radius: 2px;
        }
        .yt-logo {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-right: 8px;
        }
        .yt-logo-icon {
          width: 34px;
          height: 24px;
          background: #ff0000;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .yt-logo-icon::after {
          content: '';
          border-left: 10px solid white;
          border-top: 6px solid transparent;
          border-bottom: 6px solid transparent;
        }
        .yt-logo-text {
          font-size: 18px;
          font-weight: 700;
          color: #111;
          letter-spacing: -0.5px;
        }
        .yt-search {
          flex: 1;
          max-width: 360px;
          height: 32px;
          border: 1px solid #ddd;
          border-radius: 2px;
          padding: 0 12px;
          font-size: 14px;
          outline: none;
          background: white;
        }
        .yt-search-btn {
          width: 50px;
          height: 32px;
          background: #f8f8f8;
          border: 1px solid #ddd;
          border-left: none;
          border-radius: 0 2px 2px 0;
          cursor: pointer;
        }
        .yt-nav-icons {
          margin-left: auto;
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .yt-nav-icon-circle {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #e0c8c8;
        }

        /* BODY LAYOUT */
        .yt-body {
          display: flex;
        }

        /* SIDEBAR */
        .yt-sidebar {
          width: 40px;
          padding: 16px 8px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          align-items: center;
        }
        .yt-sidebar-item {
          width: 20px;
          height: 20px;
          background: #e0c8c8;
          border-radius: 3px;
        }
        .yt-sidebar-dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #e0c8c8;
          margin-top: 60px;
        }

        /* MAIN CONTENT */
        .yt-main {
          flex: 1;
          padding: 16px;
        }
        .yt-grid {
          display: grid;
          grid-template-columns: repeat(${columns}, 1fr);
          gap: 16px;
        }

        /* CARD */
        .yt-card {}
        .yt-card-thumb {
          width: 100%;
          aspect-ratio: 16/9;
          background: #d0c0c0;
          border-radius: 2px;
          margin-bottom: 10px;
        }
        .yt-card-info {
          display: flex;
          gap: 8px;
          align-items: flex-start;
        }
        .yt-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #e0c8c8;
          flex-shrink: 0;
        }
        .yt-card-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        /* SKELETON ANIMATION */
        .skeleton-box {
          background: linear-gradient(90deg, #e0c8c8 25%, #edd8d8 50%, #e0c8c8 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 3px;
        }
        .skeleton-title {
          height: 13px;
          width: 90%;
        }
        .skeleton-subtitle {
          height: 11px;
          width: 65%;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="yt-navbar">
        <div className="menu-icon">
          <span /><span /><span />
        </div>
        <div className="yt-logo">
          <div className="yt-logo-icon" />
          <span className="yt-logo-text">YouTube</span>
        </div>
        <input className="yt-search" placeholder="Search" readOnly />
        <button className="yt-search-btn" />
        <div className="yt-nav-icons">
          <div className="yt-nav-icon-circle" />
          <div className="yt-nav-icon-circle" />
          <div className="yt-nav-icon-circle" />
        </div>
      </nav>

      {/* BODY */}
      <div className="yt-body">
        {/* SIDEBAR */}
        <aside className="yt-sidebar">
          <div className="yt-sidebar-item" />
          <div className="yt-sidebar-item" />
          <div className="yt-sidebar-dot" />
          <div className="yt-sidebar-dot" />
        </aside>

        {/* GRID */}
        <main className="yt-main">
          <div className="yt-grid">
            {cards.map((_, i) => (
              <div className="yt-card" key={i}>
                <SkeletonBox className="yt-card-thumb" />
                <div className="yt-card-info">
                  <SkeletonBox className="yt-avatar" />
                  <div className="yt-card-text">
                    <SkeletonBox className="skeleton-title" />
                    <SkeletonBox className="skeleton-subtitle" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}