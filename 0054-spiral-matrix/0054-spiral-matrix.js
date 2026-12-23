/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function(matrix) {
    let m=matrix.length, n=matrix[0].length, upLine=-1, downLine=m, leftLine=-1, rightLine=n, direction=1, res=new Array(), r=0, c=0;
    while(res.length<m*n){
        res.push(matrix[r][c]);
        if(direction===1){
            if(c+1===rightLine){
                direction=2; 
                upLine++;      
                r++;
            }
            else c++;
        } 
        else if(direction===2){ 
            if (r+1===downLine){
                direction=3; 
                rightLine--;  
                c--;
            }
            else r++;
        } 
        else if(direction===3){
            if(c-1===leftLine) {
                direction=4; 
                downLine--;  
                r--;
            } 
            else c--;
        } 
        else if(direction===4){ 
            if(r-1===upLine){
                direction=1; 
                leftLine++;    
                c++;
            } 
            else r--;
        }
    }
    return res;
};
