// components/BackgroundVideo.jsx
export default function BackgroundVideo() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-20 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      >
        <source src="/quantum-bg.mp4" type="video/mp4" />
        Your browser doesn't support playback.
      </video>
      <div className="absolute inset-0 bg-black/60"></div>
    </div>
  );
}
