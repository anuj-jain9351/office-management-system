const employee = [
  {
    id: 1,
    firstname: "Rahul",
    email: "e@gmail.com",
    password: "123",
    activeTasks: 1,
    completedTasks: 1,
    accepted: 1,
    failedTasks: 0,
    tasks: [
      {
        active: true,
        completed: false,
        accepted: false,
        failed: false,
        task_title: "Fix login bug",
        task_description: "Resolve login API error",
        task_date: "2026-03-24",
        category: "Development"
      },
      {
        active: false,
        completed: true,
        accepted: false,
        failed: false,
        task_title: "UI update",
        task_description: "Update dashboard UI",
        task_date: "2026-03-20",
        category: "Design"
      },
      {
        active: false,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Payment integration",
        task_description: "Integrate Stripe payment",
        task_date: "2026-03-18",
        category: "Backend"
      },


      
    ]
  },

  {
    id: 2,
    firstname: "Amit",
    email: "employee2@gmail.com",
    password: "123",
    activeTasks: 0,
    completedTasks: 3,
    accepted: 3,
    failedTasks: 0,
    tasks: [
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Create API",
        task_description: "Build user API",
        task_date: "2026-03-24",
        category: "Backend"
      },
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Bug fixing",
        task_description: "Fix navbar issue",
        task_date: "2026-03-22",
        category: "Development"
      },
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Testing",
        task_description: "Test API endpoints",
        task_date: "2026-03-19",
        category: "QA"
      }
    ]
  },

  {
    id: 3,
    firstname: "Priya",
    email: "employee3@gmail.com",
    password: "123",
    activeTasks: 1,
    completedTasks: 2,
    accepted: 1,
    failedTasks: 0,
    tasks: [
      {
        active: true,
        completed: false,
        accepted: false,
        failed: false,
        task_title: "Design homepage",
        task_description: "Create homepage layout",
        task_date: "2026-03-24",
        category: "Design"
      },
      {
        active: false,
        completed: true,
        accepted: false,
        failed: false,
        task_title: "Logo update",
        task_description: "Update company logo",
        task_date: "2026-03-21",
        category: "Design"
      },
      {
        active: false,
        completed: true,
        accepted: true,
        failed: false,
        task_title: "Animation",
        task_description: "Add animations",
        task_date: "2026-03-18",
        category: "Frontend"
      }
    ]
  },

  {
    id: 4,
    firstname: "Suresh",
    email: "employee4@gmail.com",
    password: "123",
    activeTasks: 0,
    completedTasks: 3,
    accepted: 3,
    failedTasks: 0,
    tasks: [
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Database setup",
        task_description: "Setup MongoDB",
        task_date: "2026-03-24",
        category: "Database"
      },
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Schema design",
        task_description: "Design DB schema",
        task_date: "2026-03-20",
        category: "Database"
      },
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Optimization",
        task_description: "Optimize queries",
        task_date: "2026-03-17",
        category: "Backend"
      }
    ]
  },

  {
    id: 5,
    firstname: "Neha",
    email: "employee5@gmail.com",
    password: "123",
    activeTasks: 2,
    completedTasks: 1,
    accepted: 2,
    failedTasks: 0,
    tasks: [
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Write docs",
        task_description: "Prepare API docs",
        task_date: "2026-03-24",
        category: "Documentation"
      },
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Client meeting",
        task_description: "Discuss requirements",
        task_date: "2026-03-21",
        category: "Management"
      },
      {
        active: true,
        completed: false,
        accepted: true,
        failed: false,
        task_title: "Deployment",
        task_description: "Deploy app",
        task_date: "2026-03-19",
        category: "DevOps"
      }
    ]
  }
];

const admin = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: "123"
  }
];

export const setLocalStorage = ()=>{
    localStorage.setItem("employee",JSON.stringify(employee))
    localStorage.setItem("admin",JSON.stringify(admin))  
}

setLocalStorage()

export const getLocalStorage = ()=>{
   const employee =JSON.parse( localStorage.getItem('employee'))
   const admin = JSON.parse( localStorage.getItem("admin"));
    
  return {employee,admin}

}


