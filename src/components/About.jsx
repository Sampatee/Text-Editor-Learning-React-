import { NavLink, Outlet } from "react-router-dom";

function About() {
  return (
    <div className="about-container">
      <h2>About</h2>
      <section className="about-desc">
        <p>
          This is a simple Text Editor project by Sampatee to learn the usage of
          Front-End Library called React. This Editor can Convert text to
          Uppercase and LowerCase. You can Copy, Paste And Clear Text from The
          Editor with Just a Click! The Editor Counts Words and Characters in a
          Passage with Precision. Information About the Number of Vowels present
          in the Text is also Just a Click Away! You can Preview the Text with
          the "SHOW PREVIEW" Button if you have a larger piece of Text!
        </p>
        <p>Additional features --</p>
        <p>You can change Themes according to your mood.</p>
        <p>
          Alerts make your UX good by notifiying you of a successful or failed
          action on A button click.
        </p>
        <p>
          You can glide between pages from Nav Bar smoothly without a Page
          Refresh
        </p>
        <p> Thank You.</p>
      </section>
      <div className="contacts-container">
        <nav className="contact-list">
          <NavLink className="contact-link" to="/about">
            Contacts
          </NavLink>
          <NavLink className="contact-link" to="/about/address">
            Address
          </NavLink>
        </nav>
        <div className="outlet-container">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default About;
