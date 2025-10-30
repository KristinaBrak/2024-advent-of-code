const fs = require('fs')
const path = require('path')

function getLists() {
    const lines = fs
        .readFileSync(path.join(__dirname, '/input.txt'), 'utf-8')
        .split('\n')

    const [firstList, secList] = lines.reduce(([first, sec], line)=>{
        const [fst, snd] = line.split('   ').map(Number)
        return [[...first, fst], [...sec, snd]];
    },[[],[]])

    firstList.sort()
    secList.sort()

    return [firstList, secList];
}

/**
 * Day 1
 * Part 1
 */
function canculateDistances(){
    const [firstList, secList] = getLists();

    let sum = 0;
    for(let i = 0; i < firstList.length; i++){
        sum += Math.abs(secList[i] - firstList[i])
    }

    console.log(sum)
}

/**
 * Day 1
 * Part 2
 */
function calculateSimilarityScore(){
    const [firstList, secList] = getLists();
    
    let sum = 0;
    
    firstList.forEach((item)=> {
        let times = 0;
        for(let i = 0; i < secList.length; i++){
            if(item === secList[i]){
                times++
            }
        }
        sum += item * times
    })

    console.log('## sum', sum)
}

calculateSimilarityScore()