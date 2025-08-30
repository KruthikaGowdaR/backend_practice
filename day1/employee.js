class employee{
    login(){
        console.log("Employee logged in");
    }
    logout(){
        console.log("Employee logged out");
    }
    requestLeaves(leaves){
        console.log("Employee requested "+leaves+" leaves");
    }
}
class programmer extends employee{
    requestCoffee(x){
        console.log("Employee requested "+ x+" coffee");
    }   
    requestLeaves(leaves){
        console.log("Employee requested "+(leaves + 1 )+"  leaves");
    }
}
let emp2 = new employee();
let emp = new programmer();
emp2.login();
emp2.requestLeaves(3);
emp2.logout();
emp.login();
emp.requestLeaves(4);
emp.requestCoffee(2);
emp.logout();
