

const wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

const shopMain = document.querySelector('.main_shop')

if(wishlist.length === 0 ){
    shopMain.innerHTML = `
    <p> Your Wishlist is Empty </p> 
    `
}else{
    wishlist.map(item => {
        const card = document.createElement("div")
        card.classList.add("wishlist-card")
        card.id === item.id
        card.innerHTML = `
        
        <img src=${item.category.image} alt=${item.title} />
        <h1>${item.description} </h1>
        <p>${item.price}</p>


        `

        shopMain.appendChild(card)
    })
}