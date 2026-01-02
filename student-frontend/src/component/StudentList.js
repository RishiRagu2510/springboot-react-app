import React, { useEffect, useState } from 'react';
import { Table, Button, InputGroup, Form } from 'react-bootstrap';
import { getStudents, deleteStudent } from '../services/studentService';

const StudentList = ({ setEditData }) => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 5;

  const fetchStudents = async () => {
    const res = await getStudents(search);
    setStudents(res.data);
  };

  useEffect(() => { fetchStudents(); }, [search]);

  const handleDelete = async (id) => { await deleteStudent(id); fetchStudents(); };

  const filtered = students;
  const indexOfLast = currentPage * studentsPerPage;
  const indexOfFirst = indexOfLast - studentsPerPage;
  const currentStudents = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / studentsPerPage);

  return (
    <div>
      <h3>Student List</h3>
      <InputGroup className="mb-3" style={{ maxWidth: '400px' }}>
        <Form.Control placeholder="Search..." value={search} onChange={e => { setSearch(e.target.value); setCurrentPage(1); }} />
      </InputGroup>
      <Table striped bordered hover>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Department</th><th>Age</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {currentStudents.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td><td>{s.email}</td><td>{s.department}</td><td>{s.age}</td>
              <td>
                <Button variant="warning" size="sm" className="me-2" onClick={() => setEditData(s)}>Edit</Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(s.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="d-flex gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <Button key={page} size="sm" variant={page===currentPage?'primary':'outline-primary'} onClick={()=>setCurrentPage(page)}>{page}</Button>
        ))}
      </div>
    </div>
  );
};

export default StudentList;
