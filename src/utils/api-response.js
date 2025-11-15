class ApiResponse{
    constructor(statusCode, data, message="Success"){

        /*
            - 'statusCode' → HTTP status code (e.g., 200, 201)
            - 'data' → The actual payload (response data) to send back
            - 'message' → A human-readable success message (default = "Success")
            - 'success' → Boolean flag that is true for all status codes < 400

            This ensures every successful response follows a predictable structure,
            making frontend integration and debugging easier.
        */

        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }
}

export {ApiResponse};