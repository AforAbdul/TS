// Practice 1: Browser support check
// Scenario
// Your app officially supports only certain browsers.

// Your task
// Check if currentBrowser is supported
// Print:

// "Browser supported"
// "Browser NOT supported"
// 💡 Hint: compare directly using if / else

enum Browser {
  Chromes = "chrome",
  Firefoxs = "firefox",
  Edges = "edge",
}

const currentBrowser: string = "chrome";

function SupportedBroswer( browser: string) : boolean {
    if (browser === Browser.Chromes){
        return true;
    }
    else if (browser === Browser.Firefoxs){
        return true;
    }
    else if (browser === Browser.Edges){
        return true;
    }
    return false;
  
}

if (SupportedBroswer (currentBrowser)){
    console.log("Browser is supported");
}
else {
    console.log("Browser is not supported");
}


// 🧩 Practice 2: Single test case result
// Scenario
// You executed one test case.

type TestCase = [string, boolean];

const loginTest: TestCase = ["Login Test", true];

// Your task

// If test passed → print "Login Test PASSED"

// Else → print "Login Test FAILED"

// 💡 Real QA logic, no loops.

if(loginTest[1]){
    console.log(`Login test PASSED`);
}
else {
    console.log(`Login test FAILED`);
}


// 🧩 Practice 3: Environment-based execution
enum Environment {
  QA = "qa",
  Staging = "staging",
  Prod = "prod",
}

const env: Environment = Environment.QA;

// Your task

// QA → print "Running smoke tests"

// Staging → print "Running regression tests"

// Prod → print "Running sanity tests"


if (env === Environment.QA){
    console.log("Running smoke tests");
}
else if (env === Environment.Staging){
    console.log("Running Regression tests")
}
else if(env === Environment.Prod) {
    console.log ("Running Sanity Tests")
}





// 🧩 Practice 4: API status validation
enum HttpStatus {
  OK = 200,
  Unauthorized = 401,
  ServerError = 500,
}

const responseStatus: number = 401;
// Your task

// 200 → "API Passed"

// anything else → "API Failed"

if (responseStatus === HttpStatus.OK){
    console.log(" API Passed")

}
else{
    console.log("API Failed")

}


// 🧩 Practice 5: User role access
enum UserRole {
  Admin = "admin",
  User = "user",
  Guest = "guest",
}

let role: UserRole;
role = UserRole.Admin;

if (role === UserRole.Admin || role === UserRole.User) {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}