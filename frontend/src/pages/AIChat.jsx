import { useState } from "react";


function AIChat() {

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");


  const sendMessage = async () => {

    const response = await fetch(
      "http://127.0.0.1:8000/chat",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: message,
          hcp_name: "",
          specialty: "",
          notes: ""
        }),
      }
    );


    const data = await response.json();

    setReply(data.reply);

  };


  return (
    <div>

      <h1>
        AI CRM Assistant
      </h1>


      <input
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        placeholder="Ask something..."
      />


      <button onClick={sendMessage}>
        Send
      </button>


      <h3>
        AI Response:
      </h3>


      <p>
        {reply}
      </p>

    </div>
  );
}


export default AIChat;