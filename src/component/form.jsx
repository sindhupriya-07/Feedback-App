import React from 'react';

const Form = ({ feedback, setFeedback, handleSubmit }) => {
  return (
    <form onSubmit={handleSubmit}>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback here..."
        rows="5"
        cols="50"
      />
      <br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;    