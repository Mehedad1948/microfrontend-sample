import faker from 'faker';

function mount(el) {
    const cartText = `<div>You have ${faker.random.number()} items in your cart</div>`

    el.innerHTML = cartText;

    if (process.env.NODE_ENV === 'development') {
        const el = document.querySelector('#dev-cart')

        if (el) {
            // We are probably running in isolation
            mount(el)
        }
    }
}

export { mount }