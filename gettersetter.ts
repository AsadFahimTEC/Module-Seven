// getter
// setter

class BankAccount {
   public readonly userId: number;
   public userName: string;
    // private userBalance: number;
    protected _userBalance: number;

    constructor(userId: number, userName: string, userBalance: number){
        this.userId = userId;
        this.userName = userName;
        this._userBalance = userBalance;
    }

    // create method for balance add

    // balance will be set

    // addBalance(balance: number){
    //    return this._userBalance = this._userBalance + balance;
    // }

    // use setter using set

    set addBalance(amount: number){
        this._userBalance = this._userBalance + amount;
    }

    // for get 

    // getBalance(){
    //     return this._userBalance;
    // }

    // use getter using get

    get getBalance(){
       return this._userBalance; // must use return
    }
}


// create instance
const mezbaBhaiAccount = new BankAccount(111, 'Mezba', 20);

// mezbaBhaiAccount.addBalance(100); // function will be call 
// mezbaBhaiAccount.addBalance(60); // function will be call

// console.log(mezbaBhaiAccount.getBalance());

mezbaBhaiAccount.addBalance = 100;
mezbaBhaiAccount.addBalance = 60;

console.log(mezbaBhaiAccount.getBalance);
// console.log(mezbaBhaiAccount);




