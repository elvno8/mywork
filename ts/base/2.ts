//类型系统
// boolean\string\number\object\symbol\null\undefined\bigint

let a = 'hello'   //string
let b = new String('hello')     //String包装对象类型，范围比string类型大


let obj: Object 
obj = {}
obj = []
obj = true
obj = 'hi'
obj = 1
// obj = null 错误
// obj = undefined  错误

let obj2 : {}
obj2 = {}
obj2 = [1,2,3]
obj = '1'


let obj3 : object
obj3 = {}
obj3 = [1,2,3]
obj3 = function() {}
// obj3 = '123'

let s: 'hello'  //值类型
s = 'hello'
// s = 'world' 错误


let f: number | string   //联合类型
f = 1
f = '123'

let gender: 'male' | 'female'
gender = 'male'
gender = 'female'


let h: string & number

let j:{name: string, age: number}
j = {name: '张三', age: 18}


type Age = number | string
let age: Age = 18
age = '18'

const k = {x:0}
type T0 = typeof k    // {x: number}  







