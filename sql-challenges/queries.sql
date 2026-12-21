-- ============================================================
-- Campus Academy — practice questions
-- Load create.sql, then insert.sql, then answer these in SQL.
-- Write your query under each question. Start simple, then
-- add filtering, ordering, calculating, grouping, and joining.
-- ============================================================


-- ------------------------------------------------------------
-- PART 1 — Simple SELECT
-- Read rows from one table. Choose columns. Limit the result.
-- ------------------------------------------------------------

-- 1. Show every column of every student.
SELECT * FROM students;

-- 2. Show the name and building of every department.
SELECT name, building FROM departments;

-- 3. Show the first 5 students (any 5 rows is fine for now).
SELECT * from students
LIMIT 5;

-- ------------------------------------------------------------
-- PART 2 — Filtering with WHERE
-- Keep only the rows that match a condition.
-- ------------------------------------------------------------

-- 4. List students who live in Madrid.
SELECT * from students
where city = 'Madrid'; 

-- 5. List enrollments with a grade of 8 or higher.
SELECT * from enrollments
where grade > 8;

-- 6. List students enrolled in 2024 who live in Barcelona.

SELECT *
FROM students 
where enrollment_year = 2024; 

-- ------------------------------------------------------------
-- PART 3 — Ordering with ORDER BY
-- Sort the result. ASC is ascending, DESC is descending.
-- ------------------------------------------------------------


-- 7. List courses ordered by credits, from highest to lowest.

SELECT * 
from courses
order by credits DESC;
-- 8. List students ordered by city, then by last name.
SELECT * 
from students
order by city;

-- ------------------------------------------------------------
-- PART 4 — Calculating
-- Build new values from existing columns.
-- ------------------------------------------------------------

-- 9. Show each teacher's first name, last name, and salary
--     after a 10% raise. Name the new column raised_salary.
-- SELECT first_name, last_name, salary 
-- from teachers as raised_salary;

-- 10. Show each course title and its credits multiplied by 10
--     as credit_points.


-- 11. Show each graded enrollment and the grade as a percentage
--     out of 100. Name the column grade_percent.
--     Example: grade 8.50 becomes 85.00


-- ------------------------------------------------------------
-- PART 5 — Grouping and aggregate functions
-- COUNT, SUM, AVG, MIN, MAX. Use GROUP BY. Filter groups with HAVING.
-- ------------------------------------------------------------


-- 12. How many students live in each city?
SELECT COUNT(*) from students

-- 13. What is the average salary of all teachers?
SELECT 
ROUND(AVG(salary),2) 
from teachers;

-- 14. What is the average salary in each department_id?



-- 15. How many courses does each teacher_id teach?

-- 16. What is the highest, lowest, and average grade
--     in enrollments? Ignore rows where grade is NULL.

-- 17. How many enrollments does each course_id have?

-- 18. Which cities have more than 3 students?
--     Hint: GROUP BY,  HAVING



-- ------------------------------------------------------------
-- PART 6 — Joining tables
-- Combine rows from two or more tables using matching keys.
-- Look at erd.png if you are unsure which columns to match.
-- ------------------------------------------------------------

-- 19. List each teacher with the name of their department.
--     Show first_name, last_name, and the department name.

SELECT teachers.first_name , teachers.last_name , departments.name
from teachers
left join departments
on teachers.teacher_id = departments.department_id;

-- 20. List each course with the last name of the teacher who teaches it.

SELECT courses.title, teachers.last_name
from  courses
right join teachers
on teachers.teacher_id = courses.course_id;

-- 21. List each enrollment with the student's last name and the course title.

SELECT 

-- 22. List each course title, the teacher's last name, and the department name.

-- 23. List each student and how many courses they are enrolled in. Include students with zero enrollments.

-- 24. Which students have no enrollments?

-- 25. For each city, show the average grade of students from that city.
