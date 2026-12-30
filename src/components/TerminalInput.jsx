
import { useState, useRef, useEffect } from "react";

function TerminalInput({ onCommand }) {
  const [command, setCommand] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    const value = command.trim();

    if (!value) return;

    onCommand(value);
    setCommand("");
    inputRef.current?.focus();
  }

  return (
    <form
      className="command-box"
      onSubmit={handleSubmit}
      onClick={() => inputRef.current?.focus()}
    >
      <label htmlFor="terminal-command">
        visitor@dev-terminal:~$
      </label>

      <input
        ref={inputRef}
        id="terminal-command"
        type="text"
        value={command}
        onChange={(event) => setCommand(event.target.value)}
        placeholder='Type "help" to get started...'
        autoComplete="off"
        spellCheck="false"
      />
    </form>
  );
}

export default TerminalInput;
