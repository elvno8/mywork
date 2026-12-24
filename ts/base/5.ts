// interface  接口
interface Person {
    name: string,
    age: number,
    readonly gender: 'male' | 'female'
    girlFriend?: boolean
}

const c: Person = { 
    name: '张三',
    age: 18,
    gender: 'male'
    // boyFriend: true
}

// c.gender = 'female' // 错误,只读属性不能改动


function formate(obj: Person) {
    obj.age = obj.age + 1
    // obj.height = 1.88 
}
formate(c)
console.log(c);
