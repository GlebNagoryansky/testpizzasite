// показує повідомлення "Кошик порожній" і приховує форму замовлення, коли в кошику немає товарів
function toggleCartStatus(){
	const cartWrapper = document.querySelector('.cart-wrapper');
	const cartEmptyBadge = document.querySelector('[data-cart-empty]');
	const orderForm = document.querySelector('#order-form');

	if (cartWrapper.children.length > 0) {
		// у кошику є товари
		cartEmptyBadge.classList.add('none');
		orderForm.classList.remove('none');
	} else {
		// кошик порожній
		cartEmptyBadge.classList.remove('none');
		orderForm.classList.add('none');
	}
}
