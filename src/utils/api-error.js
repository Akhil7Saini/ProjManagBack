class ApiError extends Error{
    constructor(

        /*
            - 'statusCode' → HTTP status code for the error (e.g., 400, 404, 500)
            - 'message' → Short description of the error
            - 'errors' → Optional array of detailed error objects (e.g., validation errors)
            - 'stack' → Stack trace for debugging (shows where the error occurred)

            We set some additional properties to make it API-friendly.
        */

        statusCode, 
        message = "Something went Wrong",
        errors = [],
        stack = ""
    ){
        super(message)
        this.statusCode = statusCode;
        this.data = null;
        this.message = message;
        this.success = false;
        this.errors = errors;

        if(stack){
            this.stack = stack;
        }
        else{
            Error.captureStackTrace(this, this.constructor);
        }
    }
}

export {ApiError};