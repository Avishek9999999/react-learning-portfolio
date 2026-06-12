import { useState, useEffect } from "react";

function Notes() {
  const [note, setNote] = useState("");

  useEffect(() => {
    const savedNote = localStorage.getItem("myNote");

    if (savedNote) {
      setNote(savedNote);
    }
  }, []);

  const saveNote = () => {
    localStorage.setItem("myNote", note);
    alert("Note Saved Successfully!");
  };

  const deleteNote = () => {
    localStorage.removeItem("myNote");
    setNote("");
    alert("Note Deleted!");
  };

  return (
    <div>
      <h1>Project Notes</h1>

      <div className="notes-container">
        <textarea
          rows="6"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write your project notes here..."
        />

        <div>
          <button onClick={saveNote}>
            Save Note
          </button>

          <button onClick={deleteNote}>
            Delete Note
          </button>
        </div>
      </div>
    </div>
  );
}

export default Notes;