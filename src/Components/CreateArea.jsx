import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import Fab from "@mui/material/Fab";
import Zoom from "@mui/material/Zoom";

function CreateArea(props) {
  const [isExpanded, setExpanded] = useState(false);

  function expand() {
    setExpanded(true);
  }

  function deexpand(){
    setExpanded(false);
  }

  const [note, setNote] = useState({
    id: "",
    title: "",
    content: "",
  });

  function createNote(event) {
    const { name, value } = event.target;
    setNote((prev) => {
      return { ...prev, [name]: value };
    });
  }

  return (
    <div>
      <form
        className="create-note"
        onSubmit={(e) => {
          e.preventDefault();
          if (!note.title.trim() && !note.content.trim()) return;
          props.addNote(note);
          setNote({
            id: "",
            title: "",
            content: "",
          });
        }}
      >
        <input
          name="title"
          placeholder="Title"
          value={note.title}
          onChange={createNote}
          style={{ display: isExpanded ? "inline" : "none" }}
        />
        <textarea
          name="content"
          placeholder="Take a note..."
          rows={isExpanded ? 3 : 1}
          value={note.content}
          onChange={createNote}
          onFocus={expand}
          onBlur={deexpand}
        />
        <Zoom in={isExpanded}>
          <Fab type="submit">
            <AddIcon />
          </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
