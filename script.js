function mincost(arr)
{ 
	 arr.sort((a, b) => a - b);
    let totalCost = 0;

    // 2. Keep combining until only one rope remains
    while (arr.length > 1) {
        // Extract the two smallest ropes
        let first = arr.shift();
        let second = arr.shift();
        
        let currentCost = first + second;
        totalCost += currentCost;
	}
				return totalCost;
//write your code here
// return the min cost
  
}

module.exports=mincost;
