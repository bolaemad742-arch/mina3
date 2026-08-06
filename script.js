// بنخلي المتصفح يستنى لحد ما كل الصفحة تفتح الأول
document.addEventListener("click", function(event) {
    
    // بنقوله: لو الشخص داس على زرار (مؤشر عليه بأي طريقة أو فيه كلمة أضف)
    if (event.target.tagName === 'BUTTON' && event.target.innerText.includes('أضف')) {
        
        // بنجيب أقرب كارت للزرار ده
        const card = event.target.closest('.card');
        
        if (card) {
            const title = card.querySelector('h3').innerText;
            const price = card.querySelector('.price').innerText;
            const img = card.querySelector('img').src;

            const product = { title, price, img };

            // نحفظ في الذاكرة
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));

            alert('تم إضافة المنتج إلى سلة المشتريات بنجاح! 🛒');
        }
    }
});