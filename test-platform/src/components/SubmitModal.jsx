function SubmitModal({ show, onConfirm, onCancel }) {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Submit Assessment</h3>
        <p>
          Are you sure you want to submit your assessment? <br />
          You cannot make changes after submission.
        </p>

        <div className="modal-actions">
          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="confirm-btn" onClick={onConfirm}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
}

export default SubmitModal;