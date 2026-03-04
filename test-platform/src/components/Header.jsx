function Header({ time, onSubmit, onAlert }) {

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <span className="back-icon">←</span>
        <h2>Assessment Test</h2>
      </div>

      <div className="header-right">
        <div className="timer">{time}</div>

        <button
          className="fullscreen-btn"
          onClick={toggleFullscreen}
        >
          Enter Fullscreen
        </button>

        <button className="submit-btn" onClick={onSubmit}>
          Submit Test
        </button>
      </div>
    </div>
  );
}

export default Header;