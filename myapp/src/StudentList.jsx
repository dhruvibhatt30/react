function StudentList() {
  const students = [
    {
      id: 1,
      name: "abc",
      std: 4
    },
    {
      id: 2,
      name: "xyz",
      std: 6
    },
    {
      id: 3,
      name: "pqr",
      std: 5
    }
  ];

  return (
    <div>
      <h1>Student Details</h1>

      {
        students
          .filter((student) => student.std === 5)
          .map((student) => 
            <>
              <h2>Student Name : {student.name.toUpperCase()}</h2>
              <h3>Updated Standard : {student.std + 1}</h3>

              <hr />
           </>
          )
      }
    </div>
  );
}
export default StudentList;
