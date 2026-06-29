const CART_KEY = 'shoppingCart'

function getCartItems() {
    try {
        const stored = localStorage.getItem(CART_KEY)
        return stored ? JSON.parse(stored) : []
    } catch (error) {
        console.error('Failed to read cart from storage', error)
        return []
    }
}

function saveCartItems(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items))
    updateCartCount()
}

function updateCartCount() {
    const count = getCartItems().reduce((sum, item) => sum + item.quantity, 0)
    document.querySelectorAll('.cart-count').forEach((el) => {
        el.textContent = count
    })
}

function formatCurrency(value) {
    return `Rs. ${value.toFixed(2)} /-`
}

function addToCart(item) {
    const items = getCartItems()
    const existing = items.find((cartItem) => cartItem.id === item.id)

    if (existing) {
        existing.quantity += 1
    } else {
        items.push({ ...item, quantity: 1 })
    }

    saveCartItems(items)
    alert(`Added "${item.title}" to the cart.`)
}

function removeFromCart(itemId) {
    const items = getCartItems().filter((item) => item.id !== itemId)
    saveCartItems(items)
}

document.addEventListener('DOMContentLoaded', updateCartCount)
