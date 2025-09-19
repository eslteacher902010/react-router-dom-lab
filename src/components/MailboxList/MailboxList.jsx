import { Link } from 'react-router-dom';



const MailboxList = (props) => {
  return (
    <>
      <h2>Mailbox Lists</h2>
      <ul>
        {props.mailboxes.map((currentMailbox) => (
           <li key={currentMailbox.owner}>
            <Link to={`/mailboxes/${currentMailbox._id}`}>
              {currentMailbox.owner}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default MailboxList;
