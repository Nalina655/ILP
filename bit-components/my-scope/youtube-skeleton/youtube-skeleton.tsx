'use client';
import React from 'react';

export type YoutubeSkeletonProps = {
  rows?: number;
  columns?: number;
};

function SkeletonBox({ style }: { style?: React.CSSProperties }) {
  return (
    <div style={{
      background: 'linear-gradient(90deg, #e0c8c8 25%, #edd8d8 50%, #e0c8c8 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
      borderRadius: '3px',
      ...style
    }} />
  );
}

export function YoutubeSkeleton({ rows = 2, columns = 3 }: YoutubeSkeletonProps) {
  const cards = Array.from({ length: rows * columns });

  return (
    <div style={{ background: '#fff0f0', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      <nav style={{ display:'flex', alignItems:'center', padding:'8px 16px', gap:'12px', background:'#fff0f0', borderBottom:'1px solid #f0dada' }}>
        <div style={{ display:'flex', flexDirection:'column', justifyContent:'space-between', width:'18px', height:'14px', cursor:'pointer' }}>
          <span style={{ display:'block', height:'2px', background:'#333', borderRadius:'2px' }} />
          <span style={{ display:'block', height:'2px', background:'#333', borderRadius:'2px' }} />
          <span style={{ display:'block', height:'2px', background:'#333', borderRadius:'2px' }} />
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:'4px', marginRight:'8px' }}>
          <div style={{ width:'34px', height:'24px', background:'#ff0000', borderRadius:'6px', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <div style={{ borderLeft:'10px solid white', borderTop:'6px solid transparent', borderBottom:'6px solid transparent' }} />
          </div>
          <span style={{ fontSize:'18px', fontWeight:700, color:'#111', letterSpacing:'-0.5px' }}>YouTube</span>
        </div>

        <input
          style={{ flex:1, maxWidth:'360px', height:'32px', border:'1px solid #ddd', borderRadius:'2px', padding:'0 12px', fontSize:'14px', outline:'none', background:'white' }}
          placeholder="Search"
          readOnly
        />
        <button style={{ width:'50px', height:'32px', background:'#f8f8f8', border:'1px solid #ddd', borderLeft:'none', borderRadius:'0 2px 2px 0', cursor:'pointer' }} />

        <div style={{ marginLeft:'auto', display:'flex', gap:'8px', alignItems:'center' }}>
          <div style={{ width:'22px', height:'22px', borderRadius:'50%', background:'#e0c8c8' }} />
          <div style={{ width:'22px', height:'22px', borderRadius:'50%', background:'#e0c8c8' }} />
          <div style={{ width:'22px', height:'22px', borderRadius:'50%', background:'#e0c8c8' }} />
        </div>
      </nav>

      <div style={{ display:'flex' }}>
        <aside style={{ width:'40px', padding:'16px 8px', display:'flex', flexDirection:'column', gap:'20px', alignItems:'center' }}>
          <div style={{ width:'20px', height:'20px', background:'#e0c8c8', borderRadius:'3px' }} />
          <div style={{ width:'20px', height:'20px', background:'#e0c8c8', borderRadius:'3px' }} />
          <div style={{ width:'14px', height:'14px', borderRadius:'50%', background:'#e0c8c8', marginTop:'60px' }} />
          <div style={{ width:'14px', height:'14px', borderRadius:'50%', background:'#e0c8c8' }} />
        </aside>

        <main style={{ flex:1, padding:'16px' }}>
          <div style={{ display:'grid', gridTemplateColumns:`repeat(${columns}, 1fr)`, gap:'16px' }}>
            {cards.map((_, i) => (
              <div key={i}>
                <SkeletonBox style={{ width:'100%', aspectRatio:'16/9', marginBottom:'10px' }} />
                <div style={{ display:'flex', gap:'8px', alignItems:'flex-start' }}>
                  <SkeletonBox style={{ width:'28px', height:'28px', borderRadius:'50%', flexShrink:0 }} />
                  <div style={{ flex:1, display:'flex', flexDirection:'column', gap:'6px' }}>
                    <SkeletonBox style={{ height:'13px', width:'90%' }} />
                    <SkeletonBox style={{ height:'11px', width:'65%' }} />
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

export default YoutubeSkeleton;