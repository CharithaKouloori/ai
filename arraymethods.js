//push()=adds element at end of the array
//pop()=removes element from end of the array
//unshift()=adds element at begnning of array
//shift()=removes element from begnning of array
//splice()=adds/removes element from anywhere

let arr=[3,9,8,78,90,65,99,55];

arr.push(86);
console.log(arr);

arr.pop();
console.log(arr);

arr.unshift(50);
console.log(arr);

arr.shift()
console.log(arr)

//array.splice(startIndex, deleteCount, item1, item2, ...)
//deletecount=no of elements to delete
//item1,item2...=elements to add
arr.splice(2,2);//delete
console.log(arr);
arr.splice(3,0,25);//adds element 25 at index 3
console.log(arr);

//slice()=returns some portion of the array
let a=arr.slice(2,5);
console.log(a);

//concat()=combines two arrays
let arr1=[1,2,3,4,5];
let arr2=[6,7,8,9];
let result=arr1.concat(arr2);
console.log(result);

//join()=converts a array into a string
let arr3=["apple","banana","orange"];
let str=arr3.join(" ");
console.log(str);
//toString()=converts array to string
let ar3=["apple","banana","orange"];
let str1=ar3.toString();
console.log(str1);
//indexOf()=first index of that element
//lastIndexOf()=returns last index of element
let ar1=[1,2,3,5,6,2,9];
console.log(ar1.indexOf(2));
console.log(ar1.lastIndexOf(2));
//includes()=checks if an element exists in an array
console.log(ar1.includes(5));
console.log(ar1.includes(15));
//find()=returns first matching element
console.log(ar1.find(num=>num>5));
//findIndex()=returns index of first matching element
console.log(ar1.findIndex(num=>num>=5));
//forEach()=loops through an array
//ar1.forEach(num=>{console.log(num*2)});
let arr5=[1,2,3,4,5];
let sum=0;
arr5.forEach(num=>{
    sum+=num
});
console.log(sum);
//map()=transforms each element using given function and created an array of transformed elements
let result1=arr5.map(num=>num*num);
console.log(result1);
//filter()=returns an array of elements tht statisfy a condition
let ar2=[10,20,30,35,25,67,90,87,65];
let result2=ar2.filter(num=>num>25);
console.log(result2);
//reduce()=combines all elements into single value such as sum,product
let sum1=arr.reduce((total,num)=>total+num,0);
console.log(sum1);
//reduceRight()=same as reduce but from last
let alpha=["A","B","C"];
let sum2=alpha.reduceRight((value,num)=>value+num);
console.log(sum2);
//some()=returns true if any of the element satisfies the condition
console.log(ar2.some(num=>num>25));
//every()=returns true only if all elements satisfy the condition
console.log(ar2.every(num=>num>90));
//sort()=sorts the array
let num=[5,8,9,6,3,2];
num.sort();
console.log(num);
//reverse()=reverses the array
num.reverse();
console.log(num);
//fill()=fills the array with a value
console.log(num.fill(0));//fill all elements with 0
console.log(num.fill(5,1,4));//fills elements from index 1 to 3 with 5
//copywithin()=copies array elements
console.log(num.copyWithin(0,8,9));//(target,start,end)
//Array.from()=iterable to array
let string="hello";
let array=Array.from(string);
console.log(array);
//Array.of()=creates array from values
let array1=Array.of(1,2,3,4,5);
console.log(array1);
//Array.isarray()=checks if a value is a array
let array2=[1,2,3,4,5,6];
let string1="hello";
console.log(Array.isArray(array2));
console.log(Array.isArray(string1));

//keys()=returns keys
let ar6 = ["A", "B", "C"];

for (let key of ar6.keys()) {
  console.log(key);
}
//values()=returns values of an array
for(let value of ar6.values()){
    console.log(value);
}
//entries()=returns the key-value pairs
for(let entry of ar6.entries()){
    console.log(entry);
}
//flat()=flattens a nested array
let unflat=[1,2,[3,4],5,6];
console.log(unflat.flat());

function add(a,b){
    return a+b;
}
console.log(add(2,8));
//OBJECT METHODS
//keys()=returns an array of keys of the object
let user={name:"Charitha",age:20};
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));
