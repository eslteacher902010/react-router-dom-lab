// src/components/PokemonForm/PokemonForm.jsx


import { useState } from 'react';
import { useNavigate } from 'react-router';

const initialState = {

   mailboxId: '',   //mailbox id
   recipient: '',      // who gets the mail/letter
    message: ''       // the content
};

const LetterForm = (props) => {
   const [formData, setFormData] = useState(initialState);
  // New code
  const navigate = useNavigate();

  // src/components/PokemonForm/PokemonForm.jsx

const handleSubmit = (evt) => {
    evt.preventDefault();
    console.log("Submitting letter:", formData); 
    props.addLetter(formData);

    const targetId = formData.mailboxId;

    setFormData(initialState);
    // Navigate to the pokemon list page after submission.
    navigate(`/mailboxes/${targetId}`);
  };


  const handleChange = ({ target }) => {
  const value = target.name === "mailboxId" ? Number(target.value) : target.value;
  setFormData({ ...formData, [target.name]: value });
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
     }}
    >
      <h2>recipient</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="mailboxId">Mailbox:</label>
        <select
        id="mailboxId"
        name="mailboxId"
        value={formData.mailboxId}
        onChange={handleChange}
        >
        <option value="">-- Select a mailbox --</option>
        {props.mailboxes.map((mailbox) => (
            <option key={mailbox._id} value={mailbox._id}>
            {mailbox.owner} – {mailbox.size}- {mailbox.location}
            </option>
        ))}
        </select>
        <label htmlFor="recipient">recipient:</label>
        <input
          type="text"
          id="recipient"
          name="recipient"
          value={formData.recipient}
          onChange={handleChange}
        />
        <label htmlFor="message">message:</label>
        <input
          type="text"
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </main>
  );
};

export default LetterForm;
