/**
 * @param {number} dividend
 * @param {number} divisor
 * @return {number}
 */
var divide = function(dividend, divisor) {
    const MAX = 2147483647, MIN = -2147483648;
    if (dividend===MIN && divisor===-1) return MAX;
    let isNegative=(dividend<0)^(divisor<0), result=0;
    dividend=Math.abs(dividend);
    divisor=Math.abs(divisor);
    while (dividend>=divisor) {
        let temp=divisor, multiple=1;
        while (dividend>=temp+temp) {
            temp+=temp;
            multiple+=multiple;
        }
        dividend-=temp;
        result+=multiple;
    }
    return isNegative?-result:result;
};