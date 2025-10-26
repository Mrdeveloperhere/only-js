class VendingMachine{
    constructor(){
        this.coins = [500, 200, 100, 50, 20, 10, 5, 2, 1];
        this.product = [
           {
            id : 1,
            name : "Water",
            price : 10,
           },
           {
            id : 2,
            name : "Soda",
            price : 15,
           },
           {
            id : 3,
            name : "Juice",
            price : 20,
           },
        ];
        this.selectedProduct = null;
        this.insertedAmount = 0;
    }

    restock(product){
      const isExists =  this.product.find(item => item.id === product.id);
      if(isExists){
        return {
            Ok : false,
            message: "Product with this ID already exists."
        };
      }
      this.product.push(product);
      return {
          Ok : true,
          message: "Product added successfully."
      };
    }

    selectProduct(Id){
        const product = this.product.find(item => item.id === Id);
        if(!product){
            return {
                Ok: false,
                message: "Product not found."
            };
        }

        this.selectedProduct = product;
        this.insertedAmount = 0; // reset any previous inserted amount when selecting a new product
        return {
            Ok: true,
            message: "Pay the money. The price is " + this.selectedProduct.price + " and the product is " + this.selectedProduct.name + ".",
            product: this.selectedProduct
        };
    }

    insertBills(amount){
        if(!Number.isInteger(amount) || amount <= 0){
            return {
                Ok: false,
                message: "Invalid amount inserted."
            };
        }

        if (!this.selectedProduct) {
            return {
                Ok: false,
                message: "No product selected. Please select a product first."
            };
        }

        this.insertedAmount += amount;

        if(this.insertedAmount < this.selectedProduct.price){
            const remainingAmount = this.selectedProduct.price - this.insertedAmount;
            return {
                Ok: false,
                message: "Insufficient amount. Remaining: " + remainingAmount,
                remaining: remainingAmount
            };
        }

        // Enough money inserted -> dispense
        return this.dispense(this.selectedProduct);
    }

    dispense(product){
        if (!product) {
            return {
                Ok: false,
                message: "No product selected to dispense."
            };
        }

        // Remove one unit of the product (assuming unique ids)
        this.product = this.product.filter(item => item.id !== product.id);

        const changeAmount = this.insertedAmount - product.price;
        const changeCoins = changeAmount > 0 ? this.getChange(changeAmount) : [];

        // Reset state
        this.insertedAmount = 0;
        this.selectedProduct = null;

        return {
            Ok: true,
            message: "Product has been dispensed.",
            product: product,
            changeAmount: changeAmount,
            change: changeCoins
        };
    }

    // Helper function to calculate change for a given amount (returns array of coin values)
    getChange(amount){
        const coins = [];
        let remainingAmount = amount;
        for(let coin of this.coins){
            while(remainingAmount >= coin){
                coins.push(coin);
                remainingAmount -= coin;
            }
        }
        return coins;
    }
};

 const vm = new VendingMachine();
 const ms = vm.selectProduct(5);
 const ms1 = vm.insertBills(5);

 console.log(ms);
 console.log(ms1);
