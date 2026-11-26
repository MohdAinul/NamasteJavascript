{
  console.log(a);
  var a = 8;
}

{
  console.log(a);
  //let a = 10;  // ReferenceError: Cannot access 'a' before initialization
}

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// Output: 3, 3, 3
