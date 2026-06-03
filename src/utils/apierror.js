

export const badrequestexception=({message='bad request', extra=undefined}={})=>{
return errorresponse({status:400,message:message,extra:extra})
}

export const unauthorizationexception=({message='unauthorized error',extra=undefined}={})=>{
    return errorresponse({status:401,message,extra})
}

export const forbiddenexception=({message='forbidden error',extra=undefined}={})=>{
    return errorresponse({status:403,message,extra})
}

export const notfoundexception=({message='not found error',extra=undefined}={})=>{
    return errorresponse({status:404,message,extra})
}