package com.klu.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.klu.model.Student;
import com.klu.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository repo;

    public Student addStudent(Student s) {
        return repo.save(s);
    }

    public List<Student> getAllStudents() {
        return repo.findAll();
    }

    public Student updateStudent(Long id, Student s) {

        Student existing = repo.findById(id)
            .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));

        // Update fields safely
        existing.setName(s.getName());
        existing.setRoll(s.getRoll());
        existing.setClassName(s.getClassName());
        existing.setEmail(s.getEmail());

        return repo.save(existing);
    }

    public void deleteStudent(Long id) {
        repo.deleteById(id);
    }
}