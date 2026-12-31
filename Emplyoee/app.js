const employees = [
  {
    id: 1,
    name: "Puja Chand",
    position: "BSc CSIT Student",
    department: "Computer Science & Information Technology",
    image: "assets/puja-chand.png",
  },
  {
    id: 2,
    name: "Renuka Bist",
    position: "BSc CSIT Student",
    department: "Computer Science & Information Technology",
    image: "assets/renuka-bist.png",
  },
  {
    id: 3,
    name: "Puja Saud",
    position: "BSc CSIT Student",
    department: "Computer Science & Information Technology",
    image: "assets/puja-saud.png",
  },
];

function Header({ title, subtitle }) {
  return (
    <header className="header">
      <p className="eyebrow">OUR PEOPLE</p>
      <h1>{title}</h1>
      <p className="header-subtitle">{subtitle}</p>
    </header>
  );
}

function Footer({ text }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {year} {text}</p>
    </footer>
  );
}

function EmployeeCard({ name, position, department, image }) {
  return (
    <article className="card">
      <img className="avatar" src={image} alt={`${name}'s profile`} />
      <h2>{name}</h2>
      <p className="position">{position}</p>
      <span className="department">{department}</span>
    </article>
  );
}

function EmployeeList({ employees }) {
  return (
    <main className="directory">
      <div className="directory-heading">
        <h2>Meet the team</h2>
        <p>{employees.length} team members</p>
      </div>
      <div className="grid">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            position={employee.position}
            department={employee.department}
            image={employee.image}
          />
        ))}
      </div>
    </main>
  );
}

function App() {
  return (
    <div className="app">
      <Header title="Employee Directory" subtitle="The people who make our work matter." />
      <EmployeeList employees={employees} />
      <Footer text="Employee Directory" />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);