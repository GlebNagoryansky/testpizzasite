// підраховує вартість замовлення і передає її в "До сплати"
function calcCartPrice1(){
	const cartWrapper = document.querySelector('.cart-wrapper');
	const priceElements = cartWrapper.querySelectorAll('.price__currency');
	const totalPriceEl = document.querySelector('.total-price');

	let priceTotal = 0;

	priceElements.forEach(function(item){
		// кількість товарів
		const amountEl = item.closest('.cart-item').querySelector('[data-counter]');
		// визначення вартості замовлення
		priceTotal += parseInt(item.innerText) * parseInt(amountEl.innerText);
	});

	// передача ціни "ДО СПЛАТИ" в кошик
	totalPriceEl.innerText = priceTotal;
}
