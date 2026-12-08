window.addEventListener('click', function(event){
	//перевіряємо, чи клікнули по кнопці "+" або "-"
	if (event.target.dataset.action === 'plus' || event.target.dataset.action === 'minus') {
		//знаходимо батьківський клас
		const counterWrapper = event.target.closest('.counter-wrapper');
		//знаходимо потрібний лічильник (значення)
		const counter = counterWrapper.querySelector('[data-counter]');

		if (event.target.dataset.action === 'plus') {
			//збільшуємо лічильник
			counter.innerText = ++counter.innerText;
		} else if (counter.innerText > 1) {
			//зменшуємо лічильник, але не менше 1
			counter.innerText = --counter.innerText;
		}
	}else if (event.target.closest('.cart-wrapper')) {
	    //видаляємо товар з кошика
	    event.target.closest('.cart-item').remove();
    }
});
