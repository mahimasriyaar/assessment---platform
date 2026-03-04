import { useState, useRef, useEffect } from "react";
import { FaUserAlt, FaExpand } from "react-icons/fa";

function ProctoringPanel({ alerts = [] }) {
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState("");
  const [tabAlerts, setTabAlerts] = useState([]);

  const [faceStatus, setFaceStatus] = useState("Not Detected");
  const [fullscreenStatus, setFullscreenStatus] = useState("Inactive");

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Start camera
  const enableWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      streamRef.current = stream;
      setEnabled(true);
      setError("");

      setFaceStatus("Detecting...");
    } catch (err) {
      console.error("Camera Error:", err);

      if (err.name === "NotAllowedError") {
        setError("Camera permission denied. Allow camera access.");
      } else if (err.name === "NotFoundError") {
        setError("No camera device found.");
      } else {
        setError("Unable to access camera.");
      }
    }
  };

  // Attach stream
  useEffect(() => {
    if (enabled && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});

      setFaceStatus("Detected");
    }
  }, [enabled]);

  // Fullscreen detection
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (document.fullscreenElement) {
        setFullscreenStatus("Active");
      } else {
        setFullscreenStatus("Exited");
        setTabAlerts((prev) => ["Exited fullscreen", ...prev]);
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const allAlerts = [...tabAlerts, ...alerts];

  return (
    <div className="proctor-panel">
      <h3>AI Proctoring</h3>

      {!enabled ? (
        <div className="webcam-box">
          <p>Enable Webcam for AI Proctoring</p>
          <button className="enable-btn" onClick={enableWebcam}>
            Enable Webcam
          </button>
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          onContextMenu={(e) => e.preventDefault()}
          className="webcam-video"
        />
      )}

      {error && <div className="alert-box">{error}</div>}

      {/* Vertical Status Section */}
      <div className="status-vertical">
        <div className="status-card">
          <FaUserAlt className="status-icon" />
          <div>
            <span className="status-title">Face</span>
            <span className="status-value">{faceStatus}</span>
          </div>
        </div>

        <div className="status-card">
          <FaExpand className="status-icon" />
          <div>
            <span className="status-title">Fullscreen</span>
            <span className="status-value">{fullscreenStatus}</span>
          </div>
        </div>
      </div>

      <div className="recent-alerts">
        <h4>Recent Alerts</h4>

        {allAlerts.length === 0 ? (
          <p>No alerts</p>
        ) : (
          allAlerts.map((alert, index) => (
            <div key={index} className="alert-item">
              {alert}
            </div>
          ))
        )}
      </div>

      <div className="note-section">
        <strong>Note:</strong>
        <p>
          Your assessment is being monitored for security purposes.
          Please stay in fullscreen and keep your face visible.
        </p>
      </div>
    </div>
  );
}

export default ProctoringPanel;