-- ============================================================
-- Campus Academy — schema
-- Run this file first. Then run insert.sql.
-- ============================================================

DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS teachers;
DROP TABLE IF EXISTS departments;

-- A department is a group of teachers (Science, Arts, ...).
CREATE TABLE departments (
    department_id   SERIAL PRIMARY KEY,
    name            VARCHAR(80)  NOT NULL UNIQUE,
    building        VARCHAR(40)  NOT NULL
);

-- A teacher belongs to exactly one department.
CREATE TABLE teachers (
    teacher_id      SERIAL PRIMARY KEY,
    first_name      VARCHAR(50)  NOT NULL,
    last_name       VARCHAR(50)  NOT NULL,
    email           VARCHAR(120) NOT NULL UNIQUE,
    hire_date       DATE         NOT NULL,
    salary          NUMERIC(10, 2) NOT NULL CHECK (salary > 0),
    department_id   INTEGER      NOT NULL REFERENCES departments (department_id)
);

-- A student is a person enrolled at the academy.
CREATE TABLE students (
    student_id      SERIAL PRIMARY KEY,
    first_name      VARCHAR(50)  NOT NULL,
    last_name       VARCHAR(50)  NOT NULL,
    email           VARCHAR(120) NOT NULL UNIQUE,
    birth_date      DATE         NOT NULL,
    city            VARCHAR(60)  NOT NULL,
    enrollment_year INTEGER      NOT NULL CHECK (enrollment_year BETWEEN 2020 AND 2026)
);

-- A course is taught by exactly one teacher.
CREATE TABLE courses (
    course_id       SERIAL PRIMARY KEY,
    title           VARCHAR(100) NOT NULL,
    credits         INTEGER      NOT NULL CHECK (credits BETWEEN 1 AND 6),
    teacher_id      INTEGER      NOT NULL REFERENCES teachers (teacher_id)
);

-- An enrollment links one student to one course (many-to-many).
-- grade is NULL while the course is still in progress.
CREATE TABLE enrollments (
    enrollment_id   SERIAL PRIMARY KEY,
    student_id      INTEGER NOT NULL REFERENCES students (student_id),
    course_id       INTEGER NOT NULL REFERENCES courses (course_id),
    grade           NUMERIC(4, 2) CHECK (grade IS NULL OR (grade BETWEEN 0 AND 10)),
    enrolled_on     DATE    NOT NULL,
    UNIQUE (student_id, course_id)
);
