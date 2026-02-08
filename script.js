
const getProducts = () => {
    axios.get("http://localhost:3000/getProducts")
        .then(response => {
            const productList = document.getElementById('productList')
            productList.innerHTML = ""
            productList.innerHTML=`<thead>
            <tr>
                <th>Sl.no</th>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Description</th>
                <th>Stock</th>
            </tr>
        </thead>`
            response.data.forEach((product,index) => {
                const tr = document.createElement("tr")
                tr.innerHTML=`
                <td>${index+1}</td>
                <td>${product.productId}</td>
                <td>${product.productName}</td>
                <td>${product.description}</td>
                <td>${product.Stock ? 'Yes' : 'No'}</td>
                `
            productList.appendChild(tr)    
            })
        })
        .catch(error => {
            console.error("Error fetching products:", error)
        })
}