// Enum: Enumeration: data type that consists of a set of named constants called members.
// Enums are used to define a collection of related values that can be represented as a set of named constants.
// 3 Types of enum
// numeric enum, string enum, heterogenous enum
// Numeric Enum
var Browser;
(function (Browser) {
    Browser[Browser["Firefox"] = 1] = "Firefox";
    Browser[Browser["Safari"] = 2] = "Safari";
    Browser[Browser["Edge"] = getVersion("Edge")] = "Edge";
    Browser[Browser["Chrome"] = getVersion("Chrome")] = "Chrome";
})(Browser || (Browser = {}));
console.log(Browser);
function getVersion(browserName) {
    if (browserName === "Chrome") {
        return 115;
    }
    else if (browserName === "Firefox") {
        return 56;
    }
    else if (browserName === "Edge") {
        return 49;
    }
    return 0;
}
console.log(Browser.Edge);
// String Enums: String enums are a type of enum where the members are assigned string values instead of numeric values.
var environment;
(function (environment) {
    environment["Dev"] = "dev";
    environment["QA"] = "qa";
    environment["Staging"] = "staging";
    environment["Prod"] = "prod";
})(environment || (environment = {}));
console.log(environment.Dev);
// Heterogenous Enums: Enums that contain both string and numeric members are called heterogenous enums.
var Status;
(function (Status) {
    Status["Active"] = "active";
    Status[Status["deactive"] = 3] = "deactive";
    Status[Status["pending"] = 4] = "pending";
})(Status || (Status = {}));
console.log(Status.Active);
console.log(Status.pending);
