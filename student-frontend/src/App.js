import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import StudentForm from './component/StudentForm';
import StudentList from './component/StudentList';

function App() {
  const [editData, setEditData] = useState(null);
  const cancelEdit = () => setEditData(null);
  const refreshList = () => setEditData(null);

  return (
    <Container className="mt-4">
      <StudentForm editData={editData} refreshList={refreshList} cancelEdit={cancelEdit} />
      <StudentList setEditData={setEditData} />
    </Container>
  );
}

export default App;
