// Practice 1: Browser support check
// Scenario
// Your app officially supports only certain browsers.
// Your task
// Check if currentBrowser is supported
// Print:
// "Browser supported"
// "Browser NOT supported"
// 💡 Hint: compare directly using if / else
var Browser;
(function (Browser) {
    Browser["Chromes"] = "chrome";
    Browser["Firefoxs"] = "firefox";
    Browser["Edges"] = "edge";
})(Browser || (Browser = {}));
var currentBrowser = "chrome";
function SupportedBroswer(browser) {
    if (browser === Browser.Chromes) {
        return true;
    }
    else if (browser === Browser.Firefoxs) {
        return true;
    }
    else if (browser === Browser.Edges) {
        return true;
    }
    return false;
}
if (SupportedBroswer(currentBrowser)) {
    console.log("Browser is supported");
}
else {
    console.log("Browser is not supported");
}
var loginTest = ["Login Test", true];
// Your task
// If test passed → print "Login Test PASSED"
// Else → print "Login Test FAILED"
// 💡 Real QA logic, no loops.
if (loginTest[1]) {
    console.log("Login test PASSED");
}
else {
    console.log("Login test FAILED");
}
// 🧩 Practice 3: Environment-based execution
var Environment;
(function (Environment) {
    Environment["QA"] = "qa";
    Environment["Staging"] = "staging";
    Environment["Prod"] = "prod";
})(Environment || (Environment = {}));
var env = Environment.QA;
// Your task
// QA → print "Running smoke tests"
// Staging → print "Running regression tests"
// Prod → print "Running sanity tests"
if (env === Environment.QA) {
    console.log("Running smoke tests");
}
else if (env === Environment.Staging) {
    console.log("Running Regression tests");
}
else if (env === Environment.Prod) {
    console.log("Running Sanity Tests");
}
// 🧩 Practice 4: API status validation
var HttpStatus;
(function (HttpStatus) {
    HttpStatus[HttpStatus["OK"] = 200] = "OK";
    HttpStatus[HttpStatus["Unauthorized"] = 401] = "Unauthorized";
    HttpStatus[HttpStatus["ServerError"] = 500] = "ServerError";
})(HttpStatus || (HttpStatus = {}));
var responseStatus = 401;
// Your task
// 200 → "API Passed"
// anything else → "API Failed"
if (responseStatus === HttpStatus.OK) {
    console.log(" API Passed");
}
else {
    console.log("API Failed");
}
// 🧩 Practice 5: User role access
var UserRole;
(function (UserRole) {
    UserRole["Admin"] = "admin";
    UserRole["User"] = "user";
    UserRole["Guest"] = "guest";
})(UserRole || (UserRole = {}));
var role;
role = UserRole.Admin;
if (role === UserRole.Admin || role === UserRole.User) {
    console.log("Access Granted");
}
else {
    console.log("Access Denied");
}
