import { useState } from "react";


export default function InteractionForm() {

  const [hcpName, setHcpName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [hospital, setHospital] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  const [message, setMessage] = useState("");



  const saveInteraction = async (e) => {

    e.preventDefault();


    try {

      const response = await fetch(
        "http://127.0.0.1:8000/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },


          body: JSON.stringify({

            message: "Save interaction",

            hcp_name: hcpName,

            specialty: specialty,

            notes: notes

          }),
        }
      );


      const data = await response.json();


      setMessage(data.reply);


    } catch(error) {

      setMessage(
        "Server connection failed"
      );

    }

  };



  return (

    <form
      onSubmit={saveInteraction}
      style={{ maxWidth: "600px" }}
    >


      <input
        placeholder="HCP Name"
        value={hcpName}
        onChange={(e)=>setHcpName(e.target.value)}
        style={{
          width:"100%",
          marginBottom:"10px",
          padding:"10px"
        }}
      />



      <input
        placeholder="Specialty"
        value={specialty}
        onChange={(e)=>setSpecialty(e.target.value)}
        style={{
          width:"100%",
          marginBottom:"10px",
          padding:"10px"
        }}
      />



      <input
        placeholder="Hospital"
        value={hospital}
        onChange={(e)=>setHospital(e.target.value)}
        style={{
          width:"100%",
          marginBottom:"10px",
          padding:"10px"
        }}
      />



      <input
        type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)}
        style={{
          width:"100%",
          marginBottom:"10px",
          padding:"10px"
        }}
      />



      <textarea

        placeholder="Interaction Notes"

        rows="5"

        value={notes}

        onChange={(e)=>setNotes(e.target.value)}

        style={{
          width:"100%",
          marginBottom:"10px",
          padding:"10px"
        }}

      />



      <button type="submit">

        Save Interaction

      </button>



      <p>
        {message}
      </p>


    </form>

  );
}