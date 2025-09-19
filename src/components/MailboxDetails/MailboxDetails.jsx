import { useParams } from 'react-router-dom';

const MailboxDetails = (props) => {

  const { mailboxId } = useParams();
  const selectedLetters = props.letters.filter((letter) => (
    letter.mailboxId === Number(mailboxId)
  ));

  const singleMailbox = props.mailboxes.find(
  (m) => m._id === Number(mailboxId)
);

  console.log('Mailbox Object:', singleMailbox);


  if (!singleMailbox) {
    return <h2>Mailbox not found!</h2>;
  }

   return (
    <>
      <h2>{singleMailbox.owner}</h2>
      <dl
  style={{
    backgroundColor: "blue",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    color: "white",
    padding: "1rem",
    borderRadius: "8px"
  }}
>
        <dt>Owner:</dt>
        <dd>{singleMailbox.owner}</dd>
        <dt>Size:</dt>
        <dd>{singleMailbox.size}</dd>
        <dt>Location:</dt>
        <dd>{singleMailbox.location}</dd>
      </dl>


    <h3>Letters</h3>
    <ul>
      {selectedLetters.map((letter, i) => (
        <li key={i}>
          <strong>{letter.recipient}</strong>: {letter.message}
        </li>
      ))}
    </ul>
  </>

 );
};

  

export default MailboxDetails;
