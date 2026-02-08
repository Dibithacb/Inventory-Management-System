const express=require('express')
const fs=require('fs')
const cors=require("cors")

const { stringify } = require('querystring')

const app=express()

const port=3000
const PRODUCTS_FILE="./products.json"


app.use(express.json()) //req.body will be undefined, if not given
app.use(cors())

const getProducts=()=>{
    const data=fs.readFileSync(PRODUCTS_FILE,"utf-8")
    return JSON.parse(data)
}

app.get('/',(req,res)=>{
    res.send('IMS Backend Server Running')
})

//get for all products
app.get('/getProducts',(req,res)=>{
   const products= getProducts()
    res.status(200).json(products)  
})

//get for specific product:id
app.get('/getProductsById/:id',(req,res)=>{
    const products=getProducts()
    const product=products.find(p=>p.productId==req.params.id)
    if(!product){
        return res.status(404).json({message:"Product not found"})
    }
    res.status(200).json(product)
})

//Add product
app.post("/addProduct",(req,res)=>{
    const products=getProducts()
    const newProduct={
        productId:products.length+1,
        productName:req.body.productName,
        description:req.body.description,
        Stock:req.body.Stock
    }
    products.push(newProduct)
    fs.writeFileSync(PRODUCTS_FILE,JSON.stringify(products,null,2))
    res.status(201).json(newProduct)

})


//Update product
app.patch("/updateProduct/:id",(req,res)=>{
    const products=getProducts()
    const index=products.findIndex(p=>p.productId==req.params.id)

    if(index== -1){
        return res.status(404).json("Product not found")
    }
    
    products[index] = {...products[index],...req.body}
    fs.writeFileSync(PRODUCTS_FILE,JSON.stringify(products,null,2))
    res.status(200).json(products[index])
})

app.delete('/deleteProduct/:id',(req,res)=>{
    let products=getProducts()
    const index=products.findIndex(p=>p.productId==req.params.id)
    if(index==-1){
        return res.status(404).json("Product not found")
    }
    products=products.filter(p=>p.productId != req.params.id)
    fs.writeFileSync(PRODUCTS_FILE,JSON.stringify(products,null,2))
    res.status(200).json({message:"Product deleted successfully"})

})

app.listen(port,()=>{
    console.log("server started!!")
})