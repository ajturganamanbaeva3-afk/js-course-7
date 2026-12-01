

function evenOddSum(arr) {
    let evenSum = 0;
    let oddSum = 0;

 for (let num of arr) {
    if (num % 2 === 0) {
          evenSum += num;
     } else {
            oddSum += num;
        }
   }

    return [evenSum, oddSum];
}




function getPrice(price, discount) {
    return price - (price * discount / 100);
}



function splitBill(sum, people) {
    let part = Math.floor(sum / people);
    let remainder = sum % people;

    let result = [];

    for (let i = 0; i < people; i++) {
        if (i === 0) {
            result.push(part + remainder);
        } else {
            result.push(part);
        }
    }

    return result;
}
