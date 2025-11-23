import './globals.css';

export default function Page() {
  return (
    <main className="container">
      <div className="frame">
        <div className="split">
          <section className="panel left">
            <div className="ether" />
            <div className="mist" />
            <div className="ghost" aria-label="translucent ghostly figure on the left">
              <div className="body">
                <div className="eyes">
                  <div className="eye" />
                  <div className="eye" />
                </div>
                <div className="hem" />
              </div>
            </div>
          </section>
          <section className="panel right">
            <div className="face" aria-label="sinister human face emerging from shadows">
              <div className="head" />
              <div className="features">
                <div className="eye-socket left" />
                <div className="eye-socket right" />
                <div className="glint" />
                <div className="nose" />
                <div className="mouth" />
                <div className="smile" />
              </div>
            </div>
          </section>
        </div>
        <div className="fx vignette" />
        <div className="fx rgb" />
        <div className="legend"><span className="badge" /> Cinematic Horror ? 8K Look</div>
      </div>
    </main>
  );
}
