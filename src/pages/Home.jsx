function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>React Learning Portfolio</h1>

        <p>
          Welcome to our React Learning Portfolio. This project was
          developed as part of the React course assignment and
          demonstrates the React concepts learned during the semester.
        </p>

        <h2>Team Members</h2>

        <div className="team-info">
          <p>
            <strong>Avishek Khatri</strong> (2530043)
          </p>

          <p>
            <strong>Swikar Kafle</strong> (2530044)
          </p>
        </div>

        <h2>React Concepts Demonstrated</h2>

        <ul>
          <li>React Router</li>
          <li>Components & Props</li>
          <li>Profile Card</li>
          <li>List Rendering</li>
          <li>useState</li>
          <li>useEffect</li>
          <li>localStorage</li>
        </ul>

        <h2>Course Information</h2>

        <p>Course: Information Technology (IT)</p>
        <p>Institution: Ulsan College</p>
      </div>
    </div>
  );
}

export default Home;