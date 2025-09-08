import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notes, handleNotes] = useState([]);

  function addNote(note) {
    handleNotes((prev) => {
      return [
        ...prev,
        {
          id: crypto.randomUUID(),
          title: note.title,
          content: note.content,
        },
      ];
    });
  }

  function deleteNote(id) {
    handleNotes((prev) =>
      prev.filter((el) => {
        el.id !== id;
      })
    );
  }

  return (
    <div>
      <Header />
      <CreateArea addNote={addNote} />
      {notes.map((el) => {
        return (
          <Note
            key={el.id}
            id={el.id}
            title={el.title}
            content={el.content}
            onDelete={deleteNote}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
