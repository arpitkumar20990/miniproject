

(async function productListing() {
   
   let products = []
   let url = "https://dummyjson.com/products?limit=194"
   let apiRes = await fetch(url)
   let productData = await apiRes.json()

   products = [...productData.products]
   console.log(products)

   products.map((el) => {
      const main = document.querySelector("main")
      const productLink = document.createElement("a")
      productLink.href = `product.html?id=${el.id}`
      productLink.className = "product-link"
      productLink.title = el.title
      productLink.setAttribute("target", "_blank")
      main.append(productLink)

      const box = document.createElement("div")
      productLink.append(box)
      productLink.className = "box-design"

      const headingTag = document.createElement("h2")
      box.append(headingTag)
      headingTag.innerText = el.title
      headingTag.style.marginTop = "20px"

      const desc = document.createElement('p')
      box.append(desc)
      desc.innerText = el.description

      const image = document.createElement('img')
      box.append(image)
      image.src = el.thumbnail
      image.style.width = "300px"

      const priceCart = document.createElement("div")
      box.append(priceCart)
      priceCart.style.display = "flex"
      priceCart.style.width = "100%"
      priceCart.style.justifyContent = "space-between"
      priceCart.style.padding = "20px"
      priceCart.style.alignItems = "center"
      priceCart.style.fontSize = "18px"



      const price = document.createElement('p')
      price.innerText = `Rs. ${(el.price * 95).toFixed(2)} /-`
      priceCart.append(price)

      const cart = document.createElement("button")
      cart.innerText = "Add to Cart"
      priceCart.append(cart)


   })
})()