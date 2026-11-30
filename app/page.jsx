export default function HomePage() {
  return (
    <main>
      <div className="notice">
        <h1>
          <span className="deactivated-label">SITE DESATIVADO:</span>{" "}
          UTILIZE A EXTENSÃO DE OCR DISPONIBILIZADA EM NOSSA PASTA COMPARTILHADA
          (DISCO G:)
        </h1>
        <p className="extension-path">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 8V6.75A1.75 1.75 0 0 1 5.25 5h4.1c.46 0 .9.18 1.23.51l1.24 1.24h6.93A1.75 1.75 0 0 1 20.5 8.5v9.75A1.75 1.75 0 0 1 18.75 20h-13A1.75 1.75 0 0 1 4 18.25V8" />
            <path d="M4 9h16.5" />
          </svg>
          <span>
            G:\RECEPÇÃO BALANÇA\_MACROS - RECEPÇÃO BALANÇA_\EXTENSÕES - ALERTAS DE OCR
          </span>
        </p>
      </div>
    </main>
  );
}
