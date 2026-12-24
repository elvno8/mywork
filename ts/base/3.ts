//数组
// let arr: number[] = [1,2,3]
// let arr: (number | string)[] = [1,2,3,'123']

// let arr2: Array<number | string> = [1,2,3]


let arr3 = []
// arr3.push(1)
// arr3.push('123')

const arr4: readonly number[] = [1,2,3]
// console.log(arr4[0])
// arr4.push(4) 错误,只读数组不能改动
// arr4[0] = 100 错误,只读数组不能改动

const arr5: number[][] = [[1,2,3],[4,5,6]]
