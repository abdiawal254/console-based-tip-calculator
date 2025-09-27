// Tip calculator console only, calculates tip, total and per person share
// stage 1
let billAmount = 100;
let tipPercentage = 15;
let numberOfPeople = 2;


//stage 2 Small pure functions (build single-responsibility functions)
function calculateTip(bill, percentage) {
    return (bill * percentage) / 100;
}

console.log(calculateTip(100, 15));

function calculateTotal(bill, tip) {
    let sum = bill + tip;
    return sum;
}

console.log(calculateTotal(120, 20));

function calculatePerPerson(total, people) {
    // if number of people is less than 1, default it to 1
    if (people < 1) {
        people = 1;
    }
    // divide total by people and return the result
    return total / people;
}

console.log(calculatePerPerson(500, 5));

function roundToTwo(number) {
    // multiply by 100
    let multiplied = number * 100;
    //rounded to the nearest whole number
    let rounded = Math.round(multiplied);
    // divide by 100
    let result = rounded / 100
    // return the final rounded number
    return result;

}

console.log(roundToTwo(100));

function formatCurrency (number) {
    // first round the number to 2 decimal places
    let rounded = roundToTwo(number);
    // convert the rounded number to string with exactly 2 decimal places
    let fixed = rounded.toFixed(2);
    // Add a currency symbol infront
    let result = "Ksh" + fixed;
    // return the final formatted string
    return result;

}

console.log(formatCurrency(50.567));

// Stage 3 — Input validation (defend your program)

function validateInputs(bill, percentage, people) {
    // check if bill is a number greater than 0
    if(!Number.isFinite(bill) || bill <= 0) {
        return{
            valid: false,
            message: "Bill must be a number greater than 0"
        };
    }
    // check if percentage is a number greater than 0
    if(!Number.isFinite(percentage) || percentage < 0) {
        return {
            valid: false, 
            message: "Tip percentage must be a number greater than or equal to 0"
        };
    }
    // check if people is an integer >= 1
    if (!Number.isInteger(people) || people < 1) {
        return {
            valid: false , 
            message: "Number of people must be an integer greater than or equal to 1"
        };
    }
    // if everything is valid , return success
    return{
        valid: true,
        message: "Inputs are valid.",
    };
}

console.log(validateInputs(100, 15, 3));


// Stage 4 Main flow (put functions together)
//step A validate inputs
let validation = validateInputs(billAmount, tipPercentage, numberOfPeople);
// if invalid show an error and stop
if (!validation.valid) {
    console.log("Error: " + validation.message);
}else{
    //step B: calculate tip
    let tipAmount = calculateTip(billAmount, tipPercentage);
    //step C: calculate total bill
    let totalBill = calculateTotal(billAmount, tipAmount);
    //step D: Calculate per person share
    let perPersonShare = calculatePerPerson(totalBill, numberOfPeople);

    //step E:Round the numbers to 2 decimals
    tipAmount = roundToTwo(tipAmount);
    totalBill = roundToTwo(totalBill);
    perPersonShare = roundToTwo(perPersonShare);

    // step F: convert the numbers to currency strings 
    let formattedBill = formatCurrency(billAmount);
    let formattedTip = formatCurrency(tipAmount);
    let formattedTotal = formatCurrency(totalBill);
    let formattedShare  = formatCurrency(perPersonShare);

    // step G: Print results
    console.log("Bill: " + formattedBill);
    console.log("Tip (" + tipPercentage + "%): " +formattedTip);
    console.log("Total: " + formattedTotal);
    console.log("Each pays: " + formattedShare);
}

// Stage 5 --- Add a  tiny test runner (so you practice arrays , loops and objects)
// test cases bill tip and people
let testCases = [
    { bill: 100, tip: 15, people: 2},
    { bill: 45.5, tip: 10, people: 4},
    { bill: 450, tip: 18, people: 3}
];

//step 13: loop through the main flow
// run all test cases
for (let i = 0; i < testCases.length; i++) {
    let test = testCases[i]; // get current test object

    //estract the values from the object
    let billAmount = test.bill;
    let tipPercentage = test.tip;
    let numberOfPeople = test.people;

    // print header for clarity
    console.log(`\n--- Test Case ${i + 1} ---`);

    // validate inputs
    let validation = validateInputs(billAmount, tipPercentage, numberOfPeople);

    if (!validation.valid) {
        console.log("Error: " + validation,message);
    }else{
        // do the calculation
        let tipAmount = calculateTip(billAmount, tipPercentage);
        let totalBill = calculateTotal(billAmount, tipAmount);
        let perPersonShare = calculatePerPerson(totalBill, numberOfPeople);

        // round values
        tipAmount = roundToTwo(tipAmount);
        totalBill = roundToTwo(totalBill);
        perPersonShare = roundToTwo(perPersonShare);

        // format to currency
        let formattedBill = formatCurrency(billAmount);
        let formattedTip = formatCurrency(tipAmount);
        let formattedTotal = formatCurrency(totalBill);
        let formattedShare = formatCurrency(perPersonShare);

        // print results
        console.log(`Bill: ${formattedBill}`);
        console.log(`Tip (${tipPercentage}%): ${formattedTip}`);
        console.log(`Total: ${formattedTotal}`);
        console.log(`Each pays: ${formattedShare}`);

    };
}

// Stage 6 the extras 
//default tip behavior

function calculateTip(bill, tipPercentage) {
    // defensive coding: if tip percentage is missing or invalid, use 10
    if (typeof tipPercentage !== "number" || tipPercentage <= 0) {
        tipPercentage = 10;
    }

    //Tip = (bill * tip%) /100
    let tip = (bill * tipPercentage) / 100;

    return tip;
};

console.log(calculateTip(350)) // leaving it like as default assumes or
console.log(calculateTip(700, 30));


// split cents fairly
// when dividing totals , rounding can leave 1-2 cents undistributed 
// we fix this by giving extra cents fairly to the first few people

function splitBill(total, people) {
    // Basic share rounded down to cents
    let perPerson = Math.floor((total / people) * 100) / 100;

    // Total actually distributed
    let distributed = perPerson * people;

    // leftover cents after distribution
    let leftover = Math.round((total - distributed) * 100);

    // build an array of what each person pays
    let shares = new Array(people).fill(perPerson);

    //distributed leftover cents, one by one
    for (let i = 0; i < leftover; i++) {
        shares[i] += 0.01;
    }

    return shares;
}

console.log(splitBill(100, 3));



// Stage 7 -- Run and Debug Check list
// already been doing

// Stage 8 --Final polish 