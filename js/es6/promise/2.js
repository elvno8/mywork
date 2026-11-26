function xq() {
    return new  Promise((resolve, reject) => {
        setTimeout(() => {
        console.log('执行了');
        resolve()
    }, 3000)
    })
    
 
}

function marry() {
    setTimeout(() => {
        console.log('执行完了');
    }, 2000)
}

function baby() {
    setTimeout(() => {
        console.log('执行完了1');
    }, 1000)
}


xq()
    .then(() => {  //then的源码职工也会返回一个Promise实例对象，他的状态是继承前面的Promise实例
        return marry()  //如果我们人为在then里面返回一个Promise实例对象，那么then就不会启用自己的then方法，而是会采用我们人为返回的那个
    })
    .then(() => {
        baby()
    })



