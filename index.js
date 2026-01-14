import express from 'express';
import * as db from './data/database.js';

const app = express();
app.use(express.json());
const PORT = 3030;

app.get('/students/:id', async (req, res) => {
    const id = +req.params.id;
    const result = await db.getStudentsById(id);
    if (!result) return res.status(404).json({ message: 'Student not found' });
    res.status(200).json(result);
});

app.get('/subjects', async (_, res) => {
    const subjects = await db.getSubjects();
    res.status(200).json(subjects);
});

app.get('/students/', async (req, res) => {
    const query = req.query.class;
    const result = await db.getStudentsByClass(query);
    res.status(200).json(result);
});

app.post('/courses', async (req, res) => {
    const { firstname, lastname, subject } = req.body;
    const $class = req.body.class;
    let usedStudent;
    let usedSubject;

    if (!firstname || !lastname || !$class || !subject)
        return res.status(400).json({ message: 'Missing data' });

    const subjectExists = await db.getSubjectByName(subject);
    if (!subjectExists) {
        db.addSubject(subject);
        usedSubject = await db.getSubjectByName(subject);
    } else usedSubject = subjectExists;

    const studentExists = await db.getStudentsByName(firstname, lastname, $class);
    if (!studentExists) {
        db.addStudent(firstname, lastname, $class);
        usedStudent = await db.getStudentsByName(firstname, lastname, $class);
    } else usedStudent = studentExists;

    const alreadyPartaking = await db.getStudentInSubject();
    if (alreadyPartaking) {
        return res
            .status(400)
            .json({ message: `${firstname} ${lastname} already studies ${subject}.` });
    }
    db.postClassmember(usedSubject.id, usedStudent.id);
    res.status(201).json({ message: `${firstname} ${lastname} now studies ${subject}.` });
});

app.listen(PORT, () => console.log(`Server live on port ${PORT}`));
