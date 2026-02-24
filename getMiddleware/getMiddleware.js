const getMiddleware = function (req, res , next) {
   if(req.headers.authorization=='123456789'){
    next()
 } else{
    return res.send("You Are Not Authorized")
 }

}
module.exports=getMiddleware