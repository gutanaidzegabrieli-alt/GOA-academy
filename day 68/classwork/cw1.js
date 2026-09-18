//დაწერეთ პროცესორის კოდი, ვითომ შემოდის მოთხოვნა, რომელიც თქვენ უნდა დაამუშავოთ. მოთხოვნის მისამარდან გამომდინარე, მომხმარებელი გადაიყვანეთ იმავე მისამართზე. გამოიყენეთ ქვემოთ მითითებული კოდი:

//const routes = [
  //{ path: "/", content: "content for home page", needsLogin: false },
  //{ path: "/dashboard", content: "content for dashboard", needsLogin: true },
  //{ path: "/messages", content: "content for messages", needsLogin: true }
//];

const routes = [
  { path: "/", content: "content for home page", needsLogin: false },
  { path: "/dashboard", content: "content for dashboard", needsLogin: true },
  { path: "/messages", content: "content for messages", needsLogin: true }
];


const isLoggedIn = true;


function processRequest(requestPath) {

  const route = routes.find(item => item.path === requestPath);

  
  if (!route) {
    console.log("account not found");
    return;
  }


  if (route.needsLogin && !isLoggedIn) {
    console.log("Please login first");
    return;
  }



  console.log(content);
}

processRequest("/dashboard");
processRequest("/messages");
processRequest("/");

