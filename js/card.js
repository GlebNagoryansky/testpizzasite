// блок замовлення, куди додаватимуться товари
const cartWrapper = document.querySelector('.cart-wrapper');

// відстежуємо клік по сторінці
window.addEventListener('click', function(event){
	// перевіряємо, чи клікнули по кнопці "+ у кошик"
	if (event.target.hasAttribute('data-cart')) {
		// знаходимо карточку товару, в якій натиснули кнопку
		const card = event.target.closest('.card');

		// збираємо дані з карточки
		const productInfo = {
			id: card.dataset.id, // код карточки
			imgSrc: card.querySelector('.product-img').getAttribute('src'), // шлях до картинки
			title: card.querySelector('.item-title').innerText, // назва товару
			itemsInBox: card.querySelector('[data-items-in-box]').innerText, // кількість шматочків
			weight: card.querySelector('.price__weight').innerText, // вага порції
			price: card.querySelector('.price__currency').innerText, // ціна порції
			counter: card.querySelector('[data-counter]').innerText, // лічильник
		};

		// шаблон товару в кошику
		const cartItemHTML = `
			<!-- Cart item -->
			<div class="cart-item" data-id="${productInfo.id}">
				<div class="cart-item__top">
					<div class="cart-item__img">
						<img src="${productInfo.imgSrc}" alt="${productInfo.title}">
					</div>
					<div class="cart-item__desc">
						<div class="cart-item__title">${productInfo.title}</div>
						<div class="cart-item__weight">${productInfo.itemsInBox} / ${productInfo.weight}</div>

						<!-- cart-item__details -->
						<div class="cart-item__details">

							<div class="items items--small counter-wrapper">
								<div class="items__control" data-action="minus">-</div>
								<div class="items__current" data-counter="">${productInfo.counter}</div>
								<div class="items__control" data-action="plus">+</div>
							</div>

							<div class="price">
								<div class="price__currency">${productInfo.price}</div>
							</div>

						</div>
						<!-- // cart-item__details -->

					</div>
				</div>
			</div>
			<!-- // Cart item -->`;

		// відображаємо товар у кошику
		cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML);

		toggleCartStatus();
		calcCartPrice1();
	}
});

toggleCartStatus();
calcCartPrice1();
