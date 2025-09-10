
class AppError extends Error{
    constructor(){
        super();
    } 
    create(statusCode , message , StatusText){
        this.statusCode = statusCode;
        this.message = message;
        this.StatusText = StatusText; 
        return this;
    }
}

module.exports = new AppError();