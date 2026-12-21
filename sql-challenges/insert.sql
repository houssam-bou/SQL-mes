-- ============================================================
-- Campus Academy — sample data
-- Run create.sql first, then this file.
-- ============================================================

INSERT INTO departments (name, building) VALUES
    ('Computer Science', 'Turing'),
    ('Mathematics',      'Gauss'),
    ('Languages',        'Cervantes'),
    ('Science',          'Curie'),
    ('Arts',             'Picasso');

INSERT INTO teachers (first_name, last_name, email, hire_date, salary, department_id) VALUES
    ('Ana',     'Lopez',     'ana.lopez@academy.edu',     '2018-09-01', 32000.00, 1),
    ('Marco',   'Rossi',     'marco.rossi@academy.edu',   '2020-02-15', 29500.00, 1),
    ('Elena',   'Garcia',    'elena.garcia@academy.edu',  '2016-09-01', 34000.00, 2),
    ('Jonas',   'Berg',      'jonas.berg@academy.edu',    '2022-09-01', 28000.00, 2),
    ('Sofia',   'Martinez',  'sofia.martinez@academy.edu','2019-01-10', 31000.00, 3),
    ('Luca',    'Bianchi',   'luca.bianchi@academy.edu',  '2021-09-01', 27500.00, 3),
    ('Priya',   'Shah',      'priya.shah@academy.edu',    '2017-09-01', 33500.00, 4),
    ('Omar',    'Haddad',    'omar.haddad@academy.edu',   '2023-03-01', 27000.00, 4),
    ('Clara',   'Dubois',    'clara.dubois@academy.edu',  '2015-09-01', 35000.00, 5),
    ('Hugo',    'Silva',     'hugo.silva@academy.edu',    '2024-09-01', 26500.00, 5);

INSERT INTO students (first_name, last_name, email, birth_date, city, enrollment_year) VALUES
    ('Lucia',    'Fernandez', 'lucia.fernandez@student.edu', '2007-03-12', 'Madrid',    2024),
    ('Diego',    'Ruiz',      'diego.ruiz@student.edu',      '2006-11-02', 'Madrid',    2023),
    ('Marta',    'Navarro',   'marta.navarro@student.edu',   '2008-01-25', 'Valencia',  2025),
    ('Pablo',    'Iglesias',  'pablo.iglesias@student.edu',  '2007-07-19', 'Sevilla',   2024),
    ('Nora',     'Alvarez',   'nora.alvarez@student.edu',    '2006-05-08', 'Madrid',    2023),
    ('Ivan',     'Costa',     'ivan.costa@student.edu',      '2008-09-30', 'Barcelona', 2025),
    ('Sara',     'Molina',    'sara.molina@student.edu',     '2007-12-14', 'Valencia',  2024),
    ('Leo',      'Vargas',    'leo.vargas@student.edu',      '2005-04-03', 'Bilbao',    2022),
    ('Emma',     'Santos',    'emma.santos@student.edu',     '2008-06-21', 'Barcelona', 2025),
    ('Bruno',    'Perez',     'bruno.perez@student.edu',     '2006-08-17', 'Sevilla',   2023),
    ('Aisha',    'Khan',      'aisha.khan@student.edu',      '2007-02-09', 'Madrid',    2024),
    ('Tomas',    'Ortega',    'tomas.ortega@student.edu',    '2005-10-28', 'Bilbao',    2022),
    ('Valeria',  'Campos',    'valeria.campos@student.edu',  '2008-03-05', 'Valencia',  2025),
    ('Nico',     'Herrera',   'nico.herrera@student.edu',    '2007-01-16', 'Barcelona', 2024),
    ('Ines',     'Romero',    'ines.romero@student.edu',     '2006-12-01', 'Madrid',    2023),
    ('Yara',     'Benali',    'yara.benali@student.edu',     '2008-07-11', 'Sevilla',   2025);

INSERT INTO courses (title, credits, teacher_id) VALUES
    ('Introduction to Programming', 6, 1),
    ('Databases',                   6, 2),
    ('Web Development',             4, 2),
    ('Algebra',                     6, 3),
    ('Statistics',                  4, 4),
    ('English B2',                  4, 5),
    ('Spanish Literature',          3, 6),
    ('Physics',                     6, 7),
    ('Chemistry',                   4, 8),
    ('Drawing',                     3, 9),
    ('Art History',                 3, 10),
    ('Calculus',                    6, 3);

INSERT INTO enrollments (student_id, course_id, grade, enrolled_on) VALUES
    (1,  1,  8.50, '2024-09-10'),
    (1,  2,  7.00, '2024-09-10'),
    (1,  6,  9.00, '2024-09-11'),
    (2,  1,  6.50, '2023-09-12'),
    (2,  2,  8.00, '2023-09-12'),
    (2,  4,  5.50, '2023-09-13'),
    (3,  1,  NULL, '2025-09-09'),
    (3,  6,  NULL, '2025-09-09'),
    (3,  10, NULL, '2025-09-10'),
    (4,  4,  7.50, '2024-09-10'),
    (4,  8,  6.00, '2024-09-10'),
    (4,  9,  8.50, '2024-09-11'),
    (5,  2,  9.50, '2023-09-12'),
    (5,  3,  8.00, '2023-09-12'),
    (5,  5,  7.00, '2024-02-05'),
    (6,  1,  NULL, '2025-09-09'),
    (6,  3,  NULL, '2025-09-09'),
    (7,  6,  8.50, '2024-09-10'),
    (7,  7,  7.50, '2024-09-10'),
    (7,  11, 9.00, '2024-09-11'),
    (8,  4,  4.50, '2022-09-13'),
    (8,  5,  6.00, '2022-09-13'),
    (8,  12, 5.00, '2023-02-06'),
    (9,  6,  NULL, '2025-09-09'),
    (9,  10, NULL, '2025-09-10'),
    (10, 8,  7.00, '2023-09-12'),
    (10, 9,  6.50, '2023-09-12'),
    (10, 4,  8.00, '2024-02-05'),
    (11, 1,  9.00, '2024-09-10'),
    (11, 2,  8.50, '2024-09-10'),
    (11, 5,  7.50, '2024-09-11'),
    (12, 4,  6.00, '2022-09-13'),
    (12, 12, 7.00, '2022-09-13'),
    (12, 8,  5.50, '2023-02-06'),
    (13, 7,  NULL, '2025-09-09'),
    (13, 11, NULL, '2025-09-10'),
    (14, 1,  7.50, '2024-09-10'),
    (14, 3,  8.00, '2024-09-10'),
    (14, 6,  6.50, '2024-09-11'),
    (15, 2,  9.00, '2023-09-12'),
    (15, 5,  8.50, '2023-09-12'),
    (15, 12, 7.50, '2024-02-05');
-- Student 16 (Yara Benali) has no enrollments yet.
-- Course 12 (Calculus) is taught, and some students are enrolled.
