import React from 'react';
import { useState } from 'react';
import './App.css';
import Form from './component/form.jsx';

function App() {
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim() !== '') {
      setSubmitted(true);
    }
  };

  return (
    <div className="App">
      <h1>Feedback Form</h1>
      {!submitted ? (
        <Form
          feedback={feedback}
          setFeedback={setFeedback}
          handleSubmit={handleSubmit}
        />
      ) : (
        <div>
          <h2>Thank you for your feedback!</h2>
          <p>{feedback}</p>
        </div>
      )}
    </div>
  );
}

export default App;