import "./Overlay.css";

export default function Overlay({ onClose }) {
  return (
    <>
      <div className="overlay show" onClick={onClose}></div>

      <div className="inside-ctn show">
        <button className="close-btn" onClick={onClose}>×</button>
        <h1>🙏 HELLO ! 🙏</h1>
        <h2>🎊 HAPPY VINAYAKAR 🎊</h2>
        <h4>🐘 CHATURTHI 🐘</h4>
        <h4>💝 from 💝</h4>
        <img
          className="tap-img"
          src="https://d2hqh62t23qj3u.cloudfront.net/assets/TAP%20ACADEMY%20WHITE.svg"
          alt="TAP Academy"
        />
        <h3>✨ May You Get Good Vibes ✨</h3>
        <h3>🕉️ Ganpati Bappa Morya! 🕉️</h3>
      </div>
    </>
  );
}
