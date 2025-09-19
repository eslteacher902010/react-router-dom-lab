// src/App.jsx
import { useState } from 'react';
import NavBar from './components/NavBar/NavBar';
import { Route, Routes } from 'react-router-dom';


import MailboxList from './components/MailboxList/MailboxList';
import MailboxForm from './components/MailboxForm/MailboxForm';
import MailboxDetails from './components/MailboxDetails/MailboxDetails';
import LetterForm from './components/LetterForm/LetterForm';


const App = () => {
  const [mailboxes, setMailboxes] = useState([]);
  const [letters, setLetters] = useState([]);


  const addLetter = (newLetter) => {
  setLetters([...letters, newLetter]);
};

  const addMailbox = (newMailbox) => {
  const mailboxWithId = {
    _id: mailboxes.length + 1,   
    ...newMailbox,
  };
  setMailboxes([...mailboxes, mailboxWithId]);
};
console.log(mailboxes)

  return (
    <>
      <h1>Mailbox!</h1>
      <NavBar />

      <Routes>
        <Route path="/" element={<h2>Home Page</h2>} />
        <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />
        <Route path="/new-mailbox" element={<MailboxForm addMailbox={addMailbox} />} />
        <Route
            path="/mailboxes/:mailboxId"
            element={<MailboxDetails mailboxes={mailboxes} letters={letters}  />}
          />
          <Route
            path="/new-letter"
            element={<LetterForm mailboxes={mailboxes} addLetter={addLetter} />}
          />
        <Route path="*" element={<h2>Whoops, nothing here!</h2>} />
      </Routes>
    </>
  );
};

export default App;

///* Import { Routes, Route } from react-router-dom.
//* Add these routes: