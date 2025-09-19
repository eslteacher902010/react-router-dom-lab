// src/components/PokemonForm/PokemonForm.jsx

import { useState } from 'react';
import { useNavigate } from 'react-router';

const initialState = {

  owner: '',       // who rents the mailbox
  size: '',        // maybe "small", "medium", "large"
  location: '',    // branch/post office
};

const MailboxForm = (props) => {
   const [formData, setFormData] = useState(initialState);
  // New code
  const navigate = useNavigate();

  // src/components/PokemonForm/PokemonForm.jsx

    const handleSubmit = (evt) => {
    evt.preventDefault();
    props.addMailbox(formData);
    setFormData(initialState);
    // Navigate to the pokemon list page after submission.
    navigate('/mailboxes');
  };


  const handleChange = ({ target }) => {
    setFormData({ ...formData, [target.name]: target.value });
  };

  

  return (
    <main
    style={{
    maxWidth: "500px",
    margin: "2rem auto",
    padding: "2rem",
    border: "2px solid #4CAF50",
    borderRadius: "12px",
    backgroundColor: "#f9fff9",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    background: "blue",
    color: "white"
  }}>
      <h2>New MailBox</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="owner">owner:</label>
        <input
          type="text"
          id="owner"
          name="owner"
          value={formData.owner}
          onChange={handleChange}
        />
        <label htmlFor="size">size:</label>
        <input
          type="text"
          id="size"
          name="size"
          value={formData.size}
          onChange={handleChange}
        />
        <label htmlFor="location">location:</label>
        <input
          type="text"
          id="location"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </main>
  );
};

export default MailboxForm;

