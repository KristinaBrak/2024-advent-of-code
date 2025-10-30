const fs = require('fs')
const path = require('path')

const getReports = () =>{
    return fs
    .readFileSync(path.join(__dirname, '/input.txt'), 'utf-8')
    .split('\n')
    .map((line) => 
        line
        .split(' ')
        .map((level) => Number(level)));
}

const complyWithRangeRule = (diff) => 1 <= diff && diff <= 3;

const isLastCheck = (report, index, hasProblem) => hasProblem ? report.length - 1 === index :  report.length - 1 === index + 1;

const increase = (report, index) => {
    const diff = report[index+ 1] - report[index];
    if(complyWithRangeRule(diff)){
        if(isLastCheck(report, index)){
            return true;
        }else{
            return increase(report, index + 1);
        }
    } else {
        return false;
    }
}

const decrease = (report, index) => {
    const diff = report[index] - report[index + 1];

    if(complyWithRangeRule(diff)){

        if(isLastCheck(report, index)){
            return true;
        }else{
            return decrease(report, index + 1);
        }
    } else {
        return false;
    }
}


// Part 1
const howManyReportsAreSafe = () => {
    const reports = getReports();
    const list = reports.map((report)=>increase(report, 0) || decrease(report, 0));
    const result = list.filter((item) => !!item);

    console.log(result.length)
};


const getNewReport = (report, indexToRemove) => {
    if(indexToRemove === 0){
        return report.slice(1);
    }else if(indexToRemove === report.length){
        return report.slice(0, report.length)
    }else{
        return [...report.slice(0, indexToRemove), ...report.slice(indexToRemove +1, report.length)]
    }
}


const decreaseWithDampener_v2 = (report, index, hasProblem) => {
    const diff = report[index] - report[index + 1];

    if(complyWithRangeRule(diff)){
        // console.log('taip', report[index], report[index + 1])
        if(isLastCheck(report, index, hasProblem)){
            return true;
        } else {
            return decreaseWithDampener(report, index + 1, hasProblem);
        }
    } else {
        if(hasProblem){
            return false;
        }
        const newReport = getNewReport(report, index);
        if(newReport.length - 1 === index){
            return decreaseWithDampener(newReport, index, true);
        }else{
            return decreaseWithDampener(newReport, index + 1, true);
        }
    }
}

const increaseWithDamper_v1 = (report, index, hasProblem) => {
    const diff = report[index+ 1] - report[index];

    if(complyWithRangeRule(diff)){
        if(isLastCheck(report, index, hasProblem)){
            return true;
        }else{
            return increaseWithDamper(report, index + 1, hasProblem);
        }
    } else {
        if(hasProblem){
            return false;
        }
        const newReport = getNewReport(report, index);
        if(newReport.length - 1 === index){
            return increaseWithDamper(newReport, index, true);
        }else{
            return increaseWithDamper(newReport, index + 1, true);
        }
    }
}

/**
 * 
 * @param {(curr, next) => number} calculateDiff 
 * @returns {(report: number[], index: number, problemCount: number) => number}
 */
const getProblemCount = (calculateDiff) => (report, index, problemCount) => {
    console.log('----', report[index], report[index + 1],'----' )
    // end is reached
    if(report.length - 1 === index){
        console.log('## reached end')
        return problemCount;
    }

    const diff = calculateDiff(report[index], report[index + 1]);

    if(complyWithRangeRule(diff)){
        console.log('## comply' )
        return getProblemCount(calculateDiff)(report, index + 1, problemCount);
    } else {
        // try removing current incorrect entry
       if(report.length -1 < index + 1){
        console.log('## no comply end')
        return problemCount;
       }else{
           const reportWithoutIncorrectEntry = [...[...report].splice(0, index+1), ...[...report].splice(index+2)];
           console.log('## here', reportWithoutIncorrectEntry, report[index])
           return getProblemCount(calculateDiff)(reportWithoutIncorrectEntry, index, problemCount + 1);
        }
    }
}

// Part 2
const howManyReportsAreSafeWithProblemDampener = () => {
    const reports = getReports();

    const increaseWithDamperer = getProblemCount((curr, next) => next - curr);
    const decreaseWithDamperer = getProblemCount((curr, next) => curr - next);
    // const decreaseWithDamperer = () => {};

    const list = reports.map((report)=> {
        const isValidIncrease = increaseWithDamperer(report, 0, false) <= 1;
        const isValidDecrease = decreaseWithDamperer(report, 0, false) <= 1;
        console.log(report, 'inc:', isValidIncrease, ' dec:', isValidDecrease);
        return isValidIncrease || isValidDecrease;
    });
    const result = list.filter((item) => !!item);
    console.log('Result: ',result.length);
    // const result = decreaseWithDampener(reports[4], 0, false)
    // console.log(result)
};

const runDay2 = () => {
    // howManyReportsAreSafe();
    howManyReportsAreSafeWithProblemDampener();
};

runDay2();