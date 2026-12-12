/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let n=nums.length, num1=Math.abs(nums[0]), num2=-Infinity;
    for(let i=1;i<n;i++)
        if(Math.abs(nums[i])>num1){
            num2=Math.max(num2, num1);
            num1=Math.abs(nums[i]);
        }
        else 
            num2=Math.max(num2, Math.abs(nums[i]));
    return num1*num2*(10**5);
};