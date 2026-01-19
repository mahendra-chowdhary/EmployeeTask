const employees = [
  { id: 1, name: "Amit Sharma", age: 30, role: "Developer", location: "New York", salary: 80000 },
  { id: 2, name: "Neha Verma", age: 28, role: "Designer", location: "Delhi", salary: 60000 },
  { id: 3, name: "Rahul Mehta", age: 35, role: "Manager", location: "New York", salary: 95000 },
  { id: 4, name: "Priya Singh", age: 32, role: "DevOps", location: "Bangalore", salary: 85000 },
  { id: 5, name: "Karan Patel", age: 29, role: "DevOps", location: "New York", salary: 72000 }
];

// 1. Employees in New York with salary > 70,000
const nyHighSalary = employees.filter(
  emp => emp.location === "New York" && emp.salary > 70000
);
document.getElementById("nyEmployees").textContent =
  JSON.stringify(nyHighSalary, null, 2);

// 2. Names and roles (Name - Role)
const namesAndRoles = employees.map(
  emp => `${emp.name} - ${emp.role}`
);
document.getElementById("namesRoles").textContent =
  namesAndRoles.join("\n");

// 3. Total salary expenditure
const totalSalary = employees.reduce(
  (sum, emp) => sum + emp.salary, 0
);
document.getElementById("totalSalary").textContent =
  "Rs " + totalSalary;

// 4. Sort employees by salary (descending)
const sortedBySalary = [...employees].sort(
  (a, b) => b.salary - a.salary
);
document.getElementById("sortedEmployees").textContent =
  JSON.stringify(sortedBySalary, null, 2);

// 5. First DevOps employee
const firstDevOps = employees.find(
  emp => emp.role === "DevOps"
);
document.getElementById("devopsEmployee").textContent =
  JSON.stringify(firstDevOps, null, 2);
