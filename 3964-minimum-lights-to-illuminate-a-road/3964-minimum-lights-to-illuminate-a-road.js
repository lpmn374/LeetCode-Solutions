/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    let n=lights.length, stack=[], maxReach=-1;
    for (let i=0;i<n;i++){
        if(lights[i]===0){
            if(i>maxReach) stack.push(i);
        } 
        else{
            let v=lights[i], from=Math.max(0, i-v), to=Math.min(n-1,i+v);
            while(stack.length!==0 && stack[stack.length-1]>=from) stack.pop();
            maxReach = Math.max(maxReach, to);
        }
    }
    let m=stack.length;
    if(m===0) return 0;
    let prev=stack[0], count=1, res=0;
    for(let i=1;i<m;i++) {
        if (stack[i]===prev+1) count++;
        else {
            res+=Math.ceil(count/3);
            count=1;
        }
        prev=stack[i];
    }
    res+=Math.ceil(count/3);
    return res;
};
