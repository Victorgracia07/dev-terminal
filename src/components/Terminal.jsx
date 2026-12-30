
import { useState } from "react";
import TerminalInput from "./TerminalInput";
import CommandModal from "./CommandModal";

function Terminal() {
  const [history, setHistory] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  }

  function handleCommand(value) {
    const input = value.trim();
    const command = input.toLowerCase();

    if (!input) return;

    if (command === "clear") {
      setHistory([]);
      setActiveModal(null);
      return;
    }

    const modalCommands = [
      "about",
      "skills",
      "projects",
      "contact",
    ];

    let output = "Command executed successfully.";

    if (modalCommands.includes(command)) {
      output = "Command executed successfully. Opening window...";
      setActiveModal(command);
    } else if (command === "github") {
      output = "Opening GitHub profile...";
      window.open(
        "https://github.com/Victorgracia07",
        "_blank",
        "noopener,noreferrer"
      );
    } else if (command === "help") {
      output = [
        "AVAILABLE COMMANDS",
        "",
        "about     - Learn more about me",
        "skills    - Explore my technical skills",
        "projects  - View my projects",
        "contact   - Get in touch",
        "github    - Open my GitHub profile",
        "date      - Show current date",
        "clear     - Clear terminal history",
        "help      - Show available commands",
      ].join("\n");
    } else if (command === "date") {
      output = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    } else {
      output = `Command not found: ${input}\nType "help" to see available commands.`;
    }

    setHistory((previous) => [
      ...previous,
      {
        id: Date.now() + Math.random(),
        input,
        output,
      },
    ]);
  }

  return (
    <>
      <section
        className={`terminal-window ${
          theme === "dark" ? "theme-dark" : ""
        }`}
      >
        <header className="terminal-header">
          <div className="window-dots">
            <span className="red"></span>
            <span className="yellow"></span>
            <span className="green"></span>
          </div>

          <span className="terminal-name">dev-terminal</span>

          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
              title={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
            >
              {theme === "light" ? (
                <svg viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            <span className="terminal-version">v1.0.0</span>
          </div>
        </header>

        <div className="terminal-content">
          <div className="system-status">
            <span className="status-dot"></span>
            SYSTEM ONLINE
          </div>

          <h1>
            Welcome to <span>DEV TERMINAL</span>
          </h1>

          <p className="terminal-description">
            Explore my world of code, creativity and digital solutions.
          </p>

          <div className="terminal-history">
            {history.map((item) => (
              <div className="history-item" key={item.id}>
                <div className="history-command">
                  visitor@dev-terminal:~$ {item.input}
                </div>

                <pre className="history-output">
                  {item.output}
                </pre>
              </div>
            ))}
          </div>

          <TerminalInput onCommand={handleCommand} />
        </div>

        <footer className="terminal-footer">
          <span>DEV TERMINAL © 2026</span>
          <span>BUILT WITH REACT & JAVASCRIPT</span>
        </footer>
      </section>

      {activeModal && (
        <CommandModal
          type={activeModal}
          theme={theme}
          onClose={() => setActiveModal(null)}
        />
      )}
    </>
  );
}

export default Terminal;
