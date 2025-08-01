import { Card } from "./components/Card";
import style from "./App.module.css";
function App() {
  const students = [
    {
      name: "Dou",
      role: "estudiante",
      image: "https://i.pravatar.cc/200",
      description: "M gusta el fronted",
    },
    {
      name: "Josué Pérez",
      role: "estudiante",
      image: "https://i.pravatar.cc/200",
      description: "M gusta el backend",
    },
    {
      name: "Kaikar",
      role: "estudiante",
      image: "https://i.pravatar.cc/200",
      description: "M gusta el fronted y backend",
    },
  ];

  return (
    <>
    <h1 className={style.title}>Lista de estudiantes</h1>
      <section className={style.container}>
        {students.map((student, index) => {
          return (
            <Card
              key={index}
              name={student.name}
              role={student.role}
              image={student.image}
              description={student.description}
            />
          );
        })}
      </section>
    </>
  );
}

export default App;
