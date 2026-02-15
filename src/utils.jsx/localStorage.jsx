


const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "Complete UI Design",
        description: "Design the dashboard UI using Tailwind CSS",
        date: "2026-02-01",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Login Bug",
        description: "Resolve authentication issue in login module",
        date: "2026-01-28",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Write Documentation",
        description: "Prepare project documentation",
        date: "2026-01-25",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 2,
    firstName: "Amit",
    email: "employee2@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "API Integration",
        description: "Integrate backend APIs with frontend",
        date: "2026-02-02",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Database Optimization",
        description: "Optimize MySQL queries",
        date: "2026-01-30",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Testing Module",
        description: "Perform unit testing on services",
        date: "2026-01-27",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 3,
    firstName: "Suresh",
    email: "employee3@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "Create REST APIs",
        description: "Develop REST APIs using Express.js",
        date: "2026-02-03",
        category: "Backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "JWT Authentication",
        description: "Implement JWT based auth",
        date: "2026-01-29",
        category: "Security",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Code Refactoring",
        description: "Refactor old backend code",
        date: "2026-01-26",
        category: "Maintenance",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 4,
    firstName: "Priya",
    email: "employee4@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "React Components",
        description: "Build reusable React components",
        date: "2026-02-04",
        category: "Frontend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "State Management",
        description: "Implement Redux store",
        date: "2026-01-31",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Performance Fix",
        description: "Improve page load performance",
        date: "2026-01-24",
        category: "Optimization",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 5,
    firstName: "Vikas",
    email: "employee5@example.com",
    password: "123",

    taskCount: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },

    tasks: [
      {
        title: "Deploy Application",
        description: "Deploy app on AWS",
        date: "2026-02-05",
        category: "DevOps",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Configure CI/CD",
        description: "Set up GitHub Actions",
        date: "2026-01-30",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Server Monitoring",
        description: "Monitor server logs and errors",
        date: "2026-01-23",
        category: "Monitoring",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];


const admin = [
  {
    id: 101,
    email: "admin@example.com",
    password: "123"
  }
];


export const setLocalStorage = () =>{
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));

}

export const getLocalStorage = () =>{
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  
  return {employees , admin};
  
  


}