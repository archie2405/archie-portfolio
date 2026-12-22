import "./VideoBackground.css";

export default function VideoBackground() {

  return (
    <div className="video-bg-wrapper">
      <video
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={`${import.meta.env.BASE_URL}mindset-bg.mp4`} type="video/mp4" />
      </video>
      <div className="video-bg-overlay" />
    </div>
  );
}
