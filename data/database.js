import Database from 'better-sqlite3';

const db = Database('./data/database.sqlite');

db.prepare(
    `CREATE TABLE IF NOT EXISTS 'classmembers' (
        'id' INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        'subject_id' INTEGER NOT NULL,
        'student_id' INTEGER NOT NULL,
        FOREIGN KEY ('student_id') REFERENCES students('id'),
        FOREIGN KEY ('subject_id') REFERENCES subjects('id'))`,
).run();

db.prepare(
    `CREATE TABLE IF NOT EXISTS 'subjects'(
        'id' INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        'name' TEXT)`,
).run();

db.prepare(
    `CREATE TABLE IF NOT EXISTS  'students' (
        'id' INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
        'firstname' TEXT,
        'lastname' TEXT,
        'class' TEXT)`,
).run();

const getStudentsByClass = async ($class) =>
    db.prepare(`SELECT * FROM 'students' WHERE class = ? ORDER BY firstname, lastname`).all($class);

const getStudentsById = async (id) =>
    await db.prepare(`SELECT * FROM 'students' WHERE id = ?`).get(id);

const addStudent = async (firstname, lastname, $class) =>
    db
        .prepare(`INSERT INTO 'students' (firstname, lastname, class) VALUES (?, ?, ?)`)
        .run(firstname, lastname, $class);

const getStudentsByName = async (firstname, lastname, $class) =>
    await db
        .prepare(`SELECT * FROM 'students' WHERE firstname = ? AND lastname = ? AND class = ?`)
        .get(firstname, lastname, $class);

const getSubjects = async () => db.prepare(`SELECT * FROM 'subjects' ORDER BY name`).all();

const getSubjectByName = async (name) =>
    await db.prepare(`SELECT * FROM 'subjects' WHERE name = ?`).get(name);

const postClassmember = async (subjectId, studentId) =>
    await db
        .prepare(`INSERT INTO 'classmembers' (subject_id, student_id) VALUES (?, ?)`)
        .run(subjectId, studentId);

const addSubject = (name) => {
    db.prepare(`INSERT INTO 'subjects' (name) VALUES (?)`).run(name);
};

const getStudentInSubject = async (subjectId, studentId) => {
    await db
        .prepare(`SELECT * FROM 'classmembers' WHERE subject_id = ? AND student_id = ?`)
        .get(subjectId, studentId);
};

export {
    getStudentsByClass,
    getStudentInSubject,
    getSubjects,
    getStudentsById,
    postClassmember,
    getStudentsByName,
    addStudent,
    getSubjectByName,
    addSubject,
};
