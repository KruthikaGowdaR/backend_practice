class railwaystation {
    constructor(name, ticketno, address){
        this.name = name;
        this.ticketno = ticketno;
        this.address = address;
    }
    preview(){
        alert(this.name+ " your form for the train number " + this.ticketno + "is being processed");            
    }
    submit(){
        alert(this.name+ " the form is submitted for train number " + this.ticketno);            
    }
    cancel(){
        alert(this.name + " the Form is Cancelled for train number "+ this.ticketno);
    }   
    
}
let harry = new railwaystation("Harry", 205, "Bangalore, Karnataka, India");
let rohan = new railwaystation("Rohan", 222, "Mumbai, Maharashtra, India");
harry.preview();
harry.submit();
rohan.preview();
rohan.cancel(); 