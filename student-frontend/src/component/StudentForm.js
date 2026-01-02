import React, { useState, useEffect } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { addStudent, updateStudent } from '../services/studentService';

const StudentForm = ({ editData, refreshList, cancelEdit }) => {
  const [student, setStudent] = useState({ name: '', email: '', department: '', age: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (editData) setStudent(editData);
  }, [editData]);

  const handleChange = (e) => setStudent({ ...student, [e.target.name]: e.target.value });

  const validate = () => {
    if (!student.name || !student.email || !student.department || !student.age) {
      setError('All fields are required.');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(student.email)) { setError('Invalid email'); return false; }
    if (student.age <= 0) { setError('Age must be > 0'); return false; }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editData) await updateStudent(student.id, student);
    else await addStudent(student);

    setStudent({ name: '', email: '', department: '', age: '' });
    refreshList();
    if (editData) cancelEdit();
  };

  return (
    <div className="mb-4">
      <h3>{editData ? 'Edit Student' : 'Add Student'}</h3>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Control className="mb-2" placeholder="Name" name="name" value={student.name} onChange={handleChange} />
        <Form.Control className="mb-2" type="email" placeholder="Email" name="email" value={student.email} onChange={handleChange} />
        <Form.Control className="mb-2" placeholder="Department" name="department" value={student.department} onChange={handleChange} />
        <Form.Control className="mb-2" type="number" placeholder="Age" name="age" value={student.age} onChange={handleChange} />
        <Button type="submit" variant="primary" className="me-2">{editData ? 'Update' : 'Add'}</Button>
        {editData && <Button variant="secondary" onClick={cancelEdit}>Cancel</Button>}
      </Form>
    </div>
  );
};

export default StudentForm;
