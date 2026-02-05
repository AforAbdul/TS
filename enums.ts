// Enum: Enumeration: data type that consists of a set of named constants called members.
// Enums are used to define a collection of related values that can be represented as a set of named constants.

// 3 Types of enum
// numeric enum, string enum, heterogenous enum

// Numeric Enum
enum Browser {
    Firefox = 1,
    Safari,
    Edge = getVersion("Edge"),
    Chrome = getVersion("Chrome"),
}

console.log(Browser);
 
function getVersion(browserName: string): number {
    if (browserName === "Chrome"){
        return 115;
    }

    else if (browserName === "Firefox"){
        return 56;
    }

    else if (browserName === "Edge"){
         return 49;
    }

    return 0;

}

console.log( Browser.Edge);

// String Enums: String enums are a type of enum where the members are assigned string values instead of numeric values.

enum environment {
    Dev = "dev",
    QA = "qa",
    Staging = "staging",
    Prod = "prod"
}
console.log(environment.Dev);

// Heterogenous Enums: Enums that contain both string and numeric members are called heterogenous enums.

enum Status {
    Active = 'active',
    deactive = 3,
    pending
}
console.log(Status.Active);
console.log(Status.pending);
